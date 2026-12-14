import type { Check, Lesson, Scenario } from '../../shared/contracts.js';
/** 巡林的对象状态与可暂停回合回放。 */
import { $, element } from '../../dom.js';
import { BattleReplay } from '../battle-replay.js';

export class ForestScene {
  root!: HTMLElement;
  title!: HTMLElement;
  output!: HTMLParagraphElement;
  battle!: BattleReplay;
  constructor() {
    this.root = element('section', 'scenario-preview forest-preview');
    this.root.id = 'forest-preview';
    this.title = element('strong');
    this.output = element('p');
    this.output.setAttribute('role', 'status');
    this.root.append(this.title, this.output);
    $('map-stage').after(this.root);
    this.battle = new BattleReplay();
  }
  deactivate() { this.root.hidden = true; this.battle.deactivate(); }
  render(lesson: Lesson, scenario: Scenario, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
    this.root.hidden = false;
    this.title.textContent = lesson.id === 'forest_battle' ? '巡林演练 · 每次运行重新开始，不损失永久资源' : scenario.label + ' · 伙伴状态';
    this.output.textContent = lesson.id === 'forest_battle'
      ? 'test() 会记录每轮的护盾和障碍值。点“下一回合”查看变化。'
      : check ? '程序实际报告：' + (check.actual || '没有输出') : '等待运行 · 伙伴的状态将由你的程序报告。';
    this.root.classList.toggle('successful', !!check?.passed && ruleSatisfied);
    $('map-stage').classList.toggle('battle-active', lesson.id === 'forest_battle');
    if (lesson.id === 'forest_battle') this.battle.render(scenario, check);
    else this.battle.deactivate();
    $('map-stage').classList.toggle('forest-restored', completed.includes('forest_battle'));
  }
}
