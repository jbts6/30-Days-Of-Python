"""本机实践指南的可运行脚本；在当前工作目录写入问候文件。"""
from pathlib import Path
import sys

name = input('你的名字：').strip() or '旅人'
message = f'你好，{name}！'
print(message)
Path('greeting.txt').write_text(message, encoding='utf-8')
print('解释器：', sys.executable)
print('工作目录：', Path.cwd())
