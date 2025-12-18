export default class WakeUp extends Phaser.Scene {
    constructor() {
        super('WakeUp');
    }

    preload() {
        // We will create graphics on the fly in create() to save time on assets
    }

    create() {
        this.width = this.cameras.main.width;
        this.height = this.cameras.main.height;

        // 1. Drunk Background
        // Create a trippy background
        const graphics = this.add.graphics();
        graphics.fillGradientStyle(0x4a0000, 0x4a0000, 0x000000, 0x000000, 1);
        graphics.fillRect(0, 0, this.width, this.height);

        // 2. The Alarm Clock
        this.createAlarm();

        // 3. The Beer (Obstacle) - Randomly placed in front
        this.createBeer();

        // 4. Drunk Camera Effect
        this.time.addEvent({
            delay: 100,
            callback: this.drunkEffect,
            callbackScope: this,
            loop: true
        });

        // Instructions
        this.instructionText = this.add.text(this.width / 2, 50, 'ÉTEINS CE FOUTU RÉVEIL !', {
            fontSize: '28px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // "Health" / Drunkenness
        this.soberness = 0;
    }

    createAlarm() {
        this.alarmGroup = this.add.container(this.width / 2, this.height / 2);

        // Clock Body
        const clockBody = this.add.rectangle(0, 0, 200, 100, 0x333333).setStrokeStyle(4, 0xffffff);

        // Time Display
        this.timeText = this.add.text(0, -10, '08:00', {
            fontSize: '48px',
            color: '#ff0000',
            fontFamily: 'monospace'
        }).setOrigin(0.5);

        // OFF Button (The Goal)
        const btnOff = this.add.rectangle(60, 30, 60, 30, 0x00ff00).setInteractive();
        const txtOff = this.add.text(60, 30, 'OFF', { fontSize: '16px', color: '#000' }).setOrigin(0.5);

        // SNOOZE Button (Trap)
        const btnSnooze = this.add.rectangle(-60, 30, 60, 30, 0xffaa00).setInteractive();
        const txtSnooze = this.add.text(-60, 30, 'Zzz', { fontSize: '16px', color: '#000' }).setOrigin(0.5);

        this.alarmGroup.add([clockBody, this.timeText, btnOff, txtOff, btnSnooze, txtSnooze]);

        // Interaction logic
        btnOff.on('pointerdown', () => {
            this.cameras.main.fade(1000, 0, 0, 0);
            this.time.delayedCall(1000, () => {
                // TODO: Go to next scene
                console.log("Win Phase 1");
                this.scene.start('ChoiceScene'); // We will create this next
            });
        });

        btnSnooze.on('pointerdown', () => {
            // Punishment: More blur, time passes
            this.cameras.main.shake(500, 0.02);
            this.cameras.main.flash(200, 255, 0, 0);
            this.timeText.setText('08:05');
        });

        // Shake the alarm constantly
        this.tweens.add({
            targets: this.alarmGroup,
            x: '+=5',
            y: '+=5',
            duration: 50,
            yoyo: true,
            repeat: -1
        });
    }

    createBeer() {
        // A beer bottle that moves slightly
        const beerX = this.width / 2 + (Math.random() * 200 - 100);
        const beerY = this.height / 2 + 100;

        const beer = this.add.rectangle(beerX, beerY, 40, 120, 0x964b00).setInteractive(); // Brown bottle
        const label = this.add.rectangle(beerX, beerY, 30, 40, 0xffd700); // Gold label

        this.beerContainer = this.add.container(0, 0, [beer, label]);

        beer.on('pointerover', () => {
            // If mouse goes over beer, massive wobble/punishment
            this.cameras.main.shake(1000, 0.05);
            this.instructionText.setText("MERDE LA BIÈRE !!!");
            this.instructionText.setColor('#ff0000');
        });

        beer.on('pointerout', () => {
            this.instructionText.setText("ÉTEINS CE FOUTU RÉVEIL !");
            this.instructionText.setColor('#ffffff');
        });

        // Current limitation: pointerover works for desktop. 
        // For mobile/touch we might need different logic, but simple hover is good for "shaking hand" simulation.
    }

    drunkEffect() {
        // Sine wave rotation
        this.cameras.main.setRotation(Math.sin(this.time.now / 1000) * 0.05);
        this.cameras.main.setZoom(1 + Math.sin(this.time.now / 500) * 0.05);
    }
}
