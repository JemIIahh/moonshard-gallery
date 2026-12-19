import Phaser from 'phaser';
import { refreshForge } from './ui/fieldForge.js';
import Boot from './scenes/BootScene.js';
import Story from './scenes/StoryScene.js';
import Endless from './scenes/SurvivalScene.js';
import { GAME_CONFIG } from './config.js';
import { sound } from './engine/Audio.js';

const menu = document.querySelector('#menu');
class Menu extends Phaser.Scene {
  constructor() { super('MenuScene'); }
  create() {
    menu.hidden = false;
    refreshForge();
    const start = () => {
      sound.init();
      sound.resume();
      const dimension = document.querySelector('#dimension').value;
      this.registry.set('dimension', dimension);
      this.scene.start(document.querySelector('#mode').value, {
        chapter: Number(document.querySelector('#chapter').value)
      });
    };
    const button = document.querySelector('#play');
    button.onclick = start;
    button.focus();
    this.events.once('shutdown', () => { menu.hidden = true; button.onclick = null; });
  }
}
const mode = document.querySelector('#mode');
mode.onchange = () => document.querySelector('#chapter-label').hidden = mode.value !== 'StoryScene';
const pad = document.querySelector('#pad');
let triggers = {};
window.touchController = {
  state: {}, consumeTriggers() { const frame = triggers; triggers = {}; return frame; },
  show() { pad.hidden = false; }, hide() { pad.hidden = true; this.state = {}; triggers = {}; }
};
for (const button of pad.querySelectorAll('button')) {
  const key = button.dataset.key;
  button.onpointerdown = event => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    window.touchController.state[key] = true;
    triggers[key] = true;
  };
  button.onlostpointercapture = () => { delete window.touchController.state[key]; };
}
function launch() { new Phaser.Game({
  type: Phaser.AUTO, parent: 'game', backgroundColor: '#101825', pixelArt: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: 480, height: 270 },
  physics: { default: 'arcade', arcade: { gravity: { y: GAME_CONFIG.GRAVITY } } },
  scene: [Boot, Menu, Story, Endless]
});

}
document.fonts.load('10px "Press Start 2P"').then(launch, launch);
