import React from 'react'
import { Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-6 w-6 text-accent" />
              <span className="text-lg font-semibold text-foreground">HomeTailor Pets</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Personalized pet matching for happier homes. We use AI to connect pets with their perfect families.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-3">For Adopters</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/pets" className="text-muted-foreground hover:text-primary transition-colors">Find Pets</a></li>
              <li><a href="/how-it-works" className="text-muted-foreground hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="/success-stories" className="text-muted-foreground hover:text-primary transition-colors">Success Stories</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-3">For Shelters</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/shelter-signup" className="text-muted-foreground hover:text-primary transition-colors">Join Platform</a></li>
              <li><a href="/pricing" className="text-muted-foreground hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="/resources" className="text-muted-foreground hover:text-primary transition-colors">Resources</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-6 mt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 HomeTailor Pets. All rights reserved. Made with ❤️ for pets and their families.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer