import { wooGet } from '@/lib/woo';

export const revalidate = 120;

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const data = await wooGet(`/products?slug=${encodeURIComponent(params.slug)}`);
  const product = data?.[0];
  if (!product) return <main style={{maxWidth:900,margin:'0 auto',padding:'16px'}}>Produs indisponibil.</main>;

  const addToCartUrl = `${(process.env.WC_SITE_URL || '').replace(/\/$/, '')}/?add-to-cart=${product.id}`;

  return (
    <main style={{maxWidth:1100,margin:'0 auto',padding:'16px',display:'grid',gap:24,gridTemplateColumns:'1fr 1fr'}}>
      <img src={product.images?.[0]?.src} alt={product.name} style={{width:'100%',borderRadius:16,background:'#f0f0f0'}} />
      <section>
        <h1 style={{fontSize:28,fontWeight:800,margin:'8px 0'}}>{product.name}</h1>
        <div dangerouslySetInnerHTML={{__html: product.price_html || ''}} />
        <a href={addToCartUrl} style={{display:'inline-block',marginTop:16,background:'#111',color:'#fff',padding:'12px 18px',borderRadius:12,fontWeight:700,textDecoration:'none'}}>
          Adaugă în coș
        </a>
        <div style={{color:'#666',fontSize:14,marginTop:8}}>SKU: {product.sku || '-'}</div>
        <article style={{marginTop:16,lineHeight:1.6}} dangerouslySetInnerHTML={{__html: product.description || ''}} />
      </section>
    </main>
  );
}
