export default class ClassScene extends Phaser.Scene {
    constructor() {
        super('ClassScene');
    }

    init(data) {
        this.stats = data.stats || { soberness: 0, time: 0, credibility: 50 };
        this.questions = [
            {
                q: "Pourquoi êtes-vous en retard ?",
                answers: [
                    { text: "Heu... Problème de... bus ?", credible: true },
                    { text: "J'ai sauvé un chaton !", credible: false },
                    { text: "J'étais... *hic* ... malade.", credible: true }
                ]
            },
            {
                q: "Définissez la constante gravitationnelle.",
                answers: [
                    { text: "9.81 m/s²... je crois", credible: true },
                    { text: "C'est quand la bière tombe ?", credible: false },
                    { text: "G = M * ... euh ... *dort*", credible: false }
                ]
            }
        ];
        this.currentQuestion = 0;
        this.score = 0;
    }

    create() {
        this.width = this.cameras.main.width;
        this.height = this.cameras.main.height;

        // Background (Classroom Board)
        this.add.rectangle(0, 0, this.width, this.height, 0x224422).setOrigin(0);

        // Professor
        this.add.rectangle(this.width / 2, 150, 100, 100, 0xffffff);
        this.add.text(this.width / 2, 150, 'PROF', { fontSize: '20px', color: '#000' }).setOrigin(0.5);

        // Stats UI
        this.credText = this.add.text(20, 20, `Crédibilité: ${this.stats.credibility}%`, { fontSize: '20px', color: '#fff' });

        this.askQuestion();
    }

    askQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.endGame(true);
            return;
        }

        const qData = this.questions[this.currentQuestion];

        // Question Box
        if (this.qGroup) this.qGroup.destroy();
        this.qGroup = this.add.container();

        const qBg = this.add.rectangle(this.width / 2, 300, 600, 80, 0x000000);
        const qText = this.add.text(this.width / 2, 300, qData.q, { fontSize: '24px', color: '#fff' }).setOrigin(0.5);
        this.qGroup.add([qBg, qText]);

        // Answers
        let yPos = 400;
        qData.answers.forEach(ans => {
            const btn = this.add.rectangle(this.width / 2, yPos, 500, 50, 0x444444).setInteractive();
            const txt = this.add.text(this.width / 2, yPos, ans.text, { fontSize: '20px', color: '#fff' }).setOrigin(0.5);
            this.qGroup.add([btn, txt]);

            btn.on('pointerdown', () => {
                this.handleAnswer(ans);
            });

            // Hover effect
            btn.on('pointerover', () => btn.setFillStyle(0x666666));
            btn.on('pointerout', () => btn.setFillStyle(0x444444));

            yPos += 60;
        });
    }

    handleAnswer(answer) {
        if (answer.credible) {
            this.stats.credibility += 10;
            this.cameras.main.flash(200, 0, 255, 0);
        } else {
            this.stats.credibility -= 20;
            this.cameras.main.shake(200, 0.05);
        }

        this.credText.setText(`Crédibilité: ${this.stats.credibility}%`);
        this.currentQuestion++;

        if (this.stats.credibility <= 0) {
            this.endGame(false);
        } else {
            this.time.delayedCall(1000, this.askQuestion, [], this);
        }
    }

    endGame(win) {
        this.qGroup.destroy();
        const msg = win ? "VICTOIRE !\nTu as survécu au cours." : "GAME OVER\nTu t'es fait virer.";
        this.add.text(this.width / 2, this.height / 2, msg, {
            fontSize: '40px',
            color: win ? '#00ff00' : '#ff0000',
            align: 'center'
        }).setOrigin(0.5);

        // Restart button
        const btn = this.add.text(this.width / 2, this.height / 2 + 100, 'Rejouer', { fontSize: '30px', color: '#fff', backgroundColor: '#333' }).setOrigin(0.5).setInteractive();
        btn.on('pointerdown', () => {
            this.scene.start('WakeUp');
        });
    }
}
