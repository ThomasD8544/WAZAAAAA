import WakeUp from './scenes/WakeUp.js';
import ChoiceScene from './scenes/ChoiceScene.js';
import RunnerScene from './scenes/RunnerScene.js';
import ClassScene from './scenes/ClassScene.js';

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#000000',
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [WakeUp, ChoiceScene, RunnerScene, ClassScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

const game = new Phaser.Game(config);
