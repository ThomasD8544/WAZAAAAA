export default class ChoiceScene extends Phaser.Scene {
    constructor() {
        super('ChoiceScene');
    }

    create(data) {
        this.width = this.cameras.main.width;
        this.height = this.cameras.main.height;

        // Background
        this.cameras.main.setBackgroundColor('#222');

        // Title
        this.add.text(this.width / 2, 50, 'QUE FAIS-TU ?', {
            fontSize: '40px',
            color: '#fff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Choices data (Hardcoded for now, could be AI generated later)
        const choices = [
            { text: 'Prendre une douche froide', effect: { soberness: +20, time: +10, credibility: +5 }, msg: "Ça pique, mais t'es moins flou." },
            { text: 'Boire la bière restante', effect: { soberness: -20, time: +2, credibility: -10 }, msg: "Hair of the dog... Mauvaise idée." },
            { text: 'Manger un vieux kebab', effect: { soberness: +5, time: +5, credibility: -5 }, msg: "Ton estomac gronde." }
        ];

        let yPos = 150;
        choices.forEach((choice, index) => {
            const btn = this.add.container(this.width / 2, yPos);

            const bg = this.add.rectangle(0, 0, 600, 80, 0x444444).setInteractive();
            const text = this.add.text(0, 0, choice.text, { fontSize: '24px', color: '#fff' }).setOrigin(0.5);

            btn.add([bg, text]);

            bg.on('pointerover', () => bg.setFillStyle(0x666666));
            bg.on('pointerout', () => bg.setFillStyle(0x444444));

            bg.on('pointerdown', () => {
                this.handleChoice(choice);
            });

            yPos += 120;
        });

        // Current Stats display
        this.add.text(20, this.height - 50, `Retard: 15min | Sobriété: 10%`, {
            fontSize: '20px',
            color: '#888'
        });
    }

    handleChoice(choice) {
        // Show result feedback
        const feedback = this.add.text(this.width / 2, this.height - 150, choice.msg, {
            fontSize: '28px',
            color: '#00ff00',
            backgroundColor: '#000',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5);

        this.time.delayedCall(1500, () => {
            // Transition to Runner Phase
            this.scene.start('RunnerScene', { stats: choice.effect });
        }, [], this);
    }
}
