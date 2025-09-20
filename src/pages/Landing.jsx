import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Search, Video, Shield, Users, Award } from 'lucide-react'

const Landing = () => {
  const features = [
    {
      icon: <Search className="h-8 w-8 text-accent" />,
      title: 'AI-Powered Matching',
      description: 'Our advanced AI analyzes your lifestyle and preferences to find your perfect pet companion.'
    },
    {
      icon: <Video className="h-8 w-8 text-accent" />,
      title: 'Virtual Meetups',
      description: 'Meet pets virtually before adoption through video calls and AR previews in your home.'
    },
    {
      icon: <Shield className="h-8 w-8 text-accent" />,
      title: 'Trial Foster Program',
      description: 'Try fostering your potential pet for a trial period to ensure the perfect match.'
    },
    {
      icon: <Users className="h-8 w-8 text-accent" />,
      title: 'Shelter Partnership',
      description: 'We work directly with shelters to streamline the adoption process for everyone.'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Successful Adoptions' },
    { number: '500+', label: 'Partner Shelters' },
    { number: '95%', label: 'Match Success Rate' },
    { number: '24/7', label: 'Support Available' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/10 py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Find Your Perfect
                <span className="text-primary"> Pet Match</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Our AI-powered platform connects you with pets that match your lifestyle, 
                creating happier homes for both you and your new companion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="btn-primary text-lg px-8 py-3">
                  Start Matching
                </Link>
                <Link to="/pets" className="btn-outline text-lg px-8 py-3">
                  Browse Pets
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop"
                alt="Happy family with pets"
                className="rounded-xl shadow-card w-full"
              />
              <div className="absolute -bottom-4 -left-4 bg-surface p-4 rounded-lg shadow-card">
                <div className="flex items-center space-x-2">
                  <Heart className="h-6 w-6 text-accent" />
                  <span className="font-semibold text-foreground">95% Match Success</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How HomeTailor Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We've revolutionized pet adoption with technology that ensures perfect matches
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Find Your Perfect Pet?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of happy families who found their perfect companion through HomeTailor Pets
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary text-lg px-8 py-3">
              Get Started Today
            </Link>
            <Link to="/pets" className="btn-secondary text-lg px-8 py-3">
              Browse Available Pets
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing