import { GAME_CONFIG } from '../config.js';

export function applyDimension(scene) {
  const name = scene.registry.get('dimension');
  const gravityScale = name === 'glacier' ? 0.76 : name === 'ember' ? 1.09 : 1;
  scene.physics.world.gravity.y = GAME_CONFIG.GRAVITY * gravityScale;
  return name === 'glacier' || name === 'ember' ? 'rift_' + name : null;
}
