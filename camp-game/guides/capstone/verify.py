"""对已运行的补给服务做真实客户端验收；不会替换游戏存档。"""
import argparse
import json
import os
import subprocess
import sys
import time
import requests


def wait_for_service(root):
    """有限等待真实健康检查，连接失败保留明确错误。"""
    for attempt in range(60):
        try:
            response = requests.get(root + '/health', timeout=1)
            if response.status_code == 200:
                return
        except requests.RequestException:
            time.sleep(0.2)
    raise RuntimeError('服务没有就绪，请检查启动日志和MONGO_URI。')


def verify(root, restart):
    """检查读取、非法输入、实际预约与可选生产进程重启。"""
    wait_for_service(root)
    items = requests.get(root + '/api/v1/stock', timeout=3)
    items.raise_for_status()
    before = items.json()
    invalid = requests.post(root + '/api/v1/reservations', json={'quantity': 0}, timeout=3)
    assert invalid.status_code == 400, invalid.text
    assert requests.get(root + '/api/v1/stock', timeout=3).json() == before
    target = next((row for row in before if row['quantity'] > 0), None)
    if target is None:
        raise RuntimeError('没有可预约库存；请先在新的专属项目数据库导入正数物资。')
    payload = {'station': target['station'], 'item': target['item'], 'quantity': 1}
    created = requests.post(root + '/api/v1/reservations', json=payload, timeout=3)
    assert created.status_code == 201, created.text
    remaining = requests.get(root + '/api/v1/stock', timeout=3).json()
    expected = [dict(row, quantity=row['quantity'] - 1) if (row['station'], row['item']) ==
                (target['station'], target['item']) else row for row in before]
    assert remaining == expected, (remaining, expected)
    if restart:
        subprocess.run(['docker', 'compose', 'restart', 'app'], check=True)
        wait_for_service(root)
        assert requests.get(root + '/api/v1/stock', timeout=3).json() == remaining
    summary = requests.get(root + '/api/v1/summary', timeout=3).json()
    assert summary['total'] == sum(row['quantity'] for row in remaining)
    print(json.dumps({'结果': '通过', '实际预约': payload, '库存总数': summary['total'],
                      '生产进程重启': restart}, ensure_ascii=False, indent=2))


def main():
    """运行与部署无关的客户端，非零退出明确保留。"""
    parser = argparse.ArgumentParser(description='真实补给服务验收；每次会预约1件物资')
    parser.add_argument('--url', default=os.environ.get('API_URL', 'http://127.0.0.1:8000'))
    parser.add_argument('--restart-compose', action='store_true', help='真实重启compose中的app并核验持久化')
    args = parser.parse_args()
    try:
        verify(args.url.rstrip('/'), args.restart_compose)
    except (AssertionError, OSError, RuntimeError, requests.RequestException, subprocess.CalledProcessError) as error:
        print('验收失败：' + str(error), file=sys.stderr)
        raise SystemExit(1) from error


if __name__ == '__main__':
    main()
