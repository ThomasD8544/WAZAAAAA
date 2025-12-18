export default class RunnerScene extends Phaser.Scene {
    constructor() {
        super('RunnerScene');
    }

    init(data) {
        this.stats = data.stats || { soberness: 0, time: 0, credibility: 50 };
        console.log('Runner Stats:', this.stats);
    }

    create() {
        this.width = this.cameras.main.width;
        this.height = this.cameras.main.height;

        this.physics.world.gravity.y = 800; // Gravity

        // Background (Sky)
        this.add.rectangle(0, 0, this.width, this.height, 0x87CEEB).setOrigin(0);

        // Ground
        this.platforms = this.physics.add.staticGroup();
        const ground = this.add.rectangle(this.width / 2, this.height - 30, this.width, 60, 0x666666);
        this.platforms.add(ground);

        // Player (Placeholder Rectangle)
        this.player = this.add.rectangle(100, this.height - 100, 40, 60, 0x0000ff);
        this.physics.add.existing(this.player);
        this.player.body.setCollideWorldBounds(true);
        this.player.body.setBounce(0.1);

        this.physics.add.collider(this.player, this.platforms);

        // Obstacles Group
        this.obstacles = this.physics.add.group();
        this.physics.add.collider(this.obstacles, this.platforms);
        this.physics.add.overlap(this.player, this.obstacles, this.hitObstacle, null, this);

        // Inputs
        this.input.on('pointerdown', this.jump, this);
        this.input.keyboard.on('keydown-SPACE', this.jump, this);

        // Spawner logic
        this.time.addEvent({
            delay: 1500, // Spawn every 1.5s
            callback: this.spawnObstacle,
            callbackScope: this,
            loop: true
        });

        // Instructions
        this.add.text(20, 20, 'TAP / ESPACE pour SAUTER', { fontSize: '20px', color: '#000' });
        this.scoreText = this.add.text(this.width - 200, 20, 'Distance: 0m', { fontSize: '20px', color: '#000' });

        this.distance = 0;
        this.gameSpeed = 5;
        this.isGameOver = false;

        // Apply drunk effect from stats
        if (this.stats.soberness < 50) {
            // Very drunk: camera wiggle
            this.tweens.add({
                targets: this.cameras.main,
                rotation: { from: -0.02, to: 0.02 },
                duration: 1000,
                yoyo: true,
                repeat: -1
            });
        }
    }

    update() {
        if (this.isGameOver) return;

        this.distance += 0.1;
        this.scoreText.setText(`Distance: ${Math.floor(this.distance)}m / 200m`);

        // Move obstacle (simulating player movement)
        this.obstacles.getChildren().forEach(obs => {
            obs.x -= this.gameSpeed;
            if (obs.x < -50) {
                obs.destroy();
            }
        });

        // Win Condition
        if (this.distance >= 200) {
            this.scene.start('ClassScene', { stats: this.stats });
        }
    }

    jump() {
        if (this.player.body.touching.down) {
            this.player.body.setVelocityY(-500);
        }
    }

    spawnObstacle() {
        if (this.isGameOver) return;

        // Random pigeon or trash can
        const type = Math.random() > 0.5 ? 'pigeon' : 'trash'; // Placeholder logic
        const x = this.width + 50;
        const y = this.height - 70; // ground level

        let obs;
        if (type === 'pigeon') {
            // Flying somewhat low
            obs = this.add.rectangle(x, y - 50, 30, 30, 0x888888);
            this.physics.add.existing(obs);
            obs.body.allowGravity = false; // flying
        } else {
            obs = this.add.rectangle(x, y, 40, 40, 0x00ff00); // Green trash bin
            this.physics.add.existing(obs);
        }

        this.obstacles.add(obs);
    }

    hitObstacle(player, obstacle) {
        // Punishment
        this.cameras.main.shake(100, 0.05);
        this.stats.time += 5; // Delayed
        this.stats.soberness -= 5; // More dizzy
        obstacle.destroy();

        // Visual feedback
        const txt = this.add.text(player.x, player.y - 50, 'AIE !', { fontSize: '30px', color: '#ff0000', fontStyle: 'bold' });
        this.tweens.add({ targets: txt, y: player.y - 100, alpha: 0, duration: 500 });
    }
}
