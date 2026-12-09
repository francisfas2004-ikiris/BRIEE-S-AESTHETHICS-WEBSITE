// Shop search, filters, sorting and responsive product grid.
(() => {
  document.addEventListener('DOMContentLoaded',()=>{
    const S=window.Store;if(!S||!S.$('#shop-grid'))return;const products=S.getProducts();const $=S.$;const grid=$('#shop-grid');const category=$('#filter-category'),size=$('#filter-size'),color=$('#filter-color'),search=$('#shop-search'),sort=$('#sort-products');
    const params=new URLSearchParams(location.search);if(params.has('category'))category.value=params.get('category');
    [...new Set(products.flatMap(p=>p.sizes||[]))].sort().forEach(x=>size.add(new Option(x,x)));
    [...new Set(products.flatMap(p=>p.colors||[]))].sort().forEach(x=>color.add(new Option(x,x)));
    const render=()=>{let list=products.filter(p=>{const q=search.value.toLowerCase().trim();return(!category.value||p.category===category.value)&&(!size.value||(p.sizes||[]).includes(size.value))&&(!color.value||(p.colors||[]).includes(color.value))&&(!$('#min-price').value||Number(p.price)>=Number($('#min-price').value))&&(!$('#max-price').value||Number(p.price)<=Number($('#max-price').value))&&(!q||`${p.name} ${p.description} ${p.category} ${(p.colors||[]).join(' ')}`.toLowerCase().includes(q));});switch(sort.value){case'price-low':list.sort((a,b)=>a.price-b.price);break;case'price-high':list.sort((a,b)=>b.price-a.price);break;case'rating':list.sort((a,b)=>(b.rating||0)-(a.rating||0));break;}$('#result-count').textContent=`${list.length} ${list.length===1?'style':'styles'} found`;grid.innerHTML=list.length?list.map(window.productCard).join(''):'<div class="empty-state">No styles match those filters. Try changing your search.</div>';};
    [category,size,color,search,sort,$('#min-price'),$('#max-price')].forEach(el=>el.addEventListener('input',render));$('#clear-filters').addEventListener('click',()=>{category.value=size.value=color.value=search.value=$('#min-price').value=$('#max-price').value='';sort.value='newest';render();});setTimeout(render,180);
  });
})();
