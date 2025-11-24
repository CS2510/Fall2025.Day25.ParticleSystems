class Particle {
  /**@type(Number) */
  x

  /**@type(Number) */
  y

  /**@type(Number) */
  v

  /**@type(Number) */
  theta

  /**@type(Number) */
  startTime

  /**@type(Number) */
  endTime

  /**@type(Boolean) */
  done = false

  update() {
    this.x += Math.cos(this.theta) * this.v
    this.y += Math.sin(this.theta) * this.v

    if (Time.time > this.endTime)
      this.done = true

  }

  draw(ctx) {
    ctx.fillStyle = "white"
    ctx.beginPath()
    ctx.arc(this.x - 1, this.y - 1, 2, 0, Math.PI * 2)
    ctx.fill()
  }
}

class ParticleSystem extends Component {
  /**@type(Particle[]) */
  particles = []

  SHAPE_POINT = 0
  SHAPE_SPHERE = 1
  SHAPE_LINE = 2

  duration = 1
  particleLifetime = 1
  startVelocity = 1
  endVelocity = 1
  emissionRate = 100
  startingParticles = 100

  emittedParticles = 0

  start() {
    this.startTime = Time.time
  }

  update() {
    for (const particle of this.particles) {
      particle.update()
    }
    //Generate new particles
    if (Time.time < this.duration + this.startTime) {
      while (this.emittedParticles < this.startingParticles + (Time.time - this.startTime) * this.emissionRate) {
        this.createParticle()
      }
    }
    this.particles = this.particles.filter(p => !p.done)

  }

  draw(ctx) {
    for (const particle of this.particles) {
      particle.draw(ctx)
    }
  }

  createParticle() {
    const particle = new Particle()
    particle.startTime = Time.time
    particle.endTime = Time.time + this.particleLifetime
    particle.x = this.transform.position.x
    particle.y = this.transform.position.y
    particle.theta = Math.random() * Math.PI * 2
    particle.v = 1

    this.particles.push(particle)
    this.emittedParticles++
  }
}