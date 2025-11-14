const projects = [
  {title:'User Management System',desc:'PHP + MySQL CRUD & Auth',link:'projects/ums'},
  {title:'Portfolio',desc:'This site',link:'#'},
  {title:'E-commerce Demo',desc:'PHP orders & admin',link:'projects/store'}
];
const grid = document.getElementById('projectGrid');
projects.forEach(p=>{
  const el=document.createElement('div');
  el.className='card';
  el.innerHTML=`<h4>${p.title}</h4><p>${p.desc}</p><a href="${p.link}">View</a>`;
  grid.appendChild(el);
});
