export const metadata = {
  title: 'GSMSuper — Next.js + Woo Starter',
  description: 'Frontend rapid peste WooCommerce, cu Next.js',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body style={{margin:0,fontFamily:'system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Helvetica Neue,Arial'}}>
        <header style={{maxWidth:1100,margin:'0 auto',padding:'16px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <strong>Next × Woo</strong>
          <nav style={{display:'flex',gap:12}}>
            <a href="/" style={{textDecoration:'none',color:'#111'}}>Acasă</a>
            <a href="/api/health" style={{textDecoration:'none',color:'#111'}}>Health</a>
          </nav>
        </header>
        {children}
        <footer style={{maxWidth:1100,margin:'40px auto',padding:'16px',color:'#666',fontSize:14}}>
          Demo starter Next.js + WooCommerce. Optimizează SEO & Ads după nevoie.
        </footer>
      </body>
    </html>
  );
}
