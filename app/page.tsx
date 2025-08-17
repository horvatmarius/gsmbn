import Image from 'next/image';
import Link from 'next/link';
import { wooGet } from '../lib/woo';

export const revalidate = 60; // ISR-like freshness for static exports (works on Vercel)

export default async function Home() {
  const products = await wooGet('/products?status=publish&per_page=24');
  return (
    <main style={{maxWidth:1100,margin:'0 auto',padding:'16px',display:'grid',gap:16,gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))'}}>
      {products.map((p: any) => (
        <Link key={p.id} href={`/p/${p.slug}`} style={{display:'block',padding:14,borderRadius:16,boxShadow:'0 6px 18px rgba(0,0,0,.06)',textDecoration:'none',color:'#111'}}>
          {p.images?.[0]?.src ? (
            // Using next/image gives automatic optimization when deployed on Vercel
            <Image
              src={p.images[0].src}
              alt={p.name}
              width={600}
              height={450}
              style={{width:'100%',height:'auto',borderRadius:12,background:'#f0f0f0'}}
            />
          ) : <div style={{height:160,background:'#f0f0f0',borderRadius:12}} />}
          <div style={{fontWeight:700,marginTop:10,minHeight:40}}>{p.name}</div>
          <div dangerouslySetInnerHTML={{__html: p.price_html || ''}} />
        </Link>
      ))}
    </main>
  );
}
