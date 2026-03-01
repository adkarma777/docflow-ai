const Footer = () => {
  return (
    <footer id="about" className="border-t border-border/50 py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-display text-lg font-bold text-gradient">Nova</span>
            <p className="text-sm text-muted-foreground mt-1">Build faster. Ship smarter.</p>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Docs</a>
            <a href="#" className="hover:text-foreground transition-colors">Status</a>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 Nova. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
