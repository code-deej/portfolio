(function(){
  var map=[".xxxxxxxxx.",
           "xkkkkkkkkkx",
           "xkkkkkbkkkx",
           "xkbkkbkkbkx",
           "xbkkkbkkkbx",
           "xkbkkbkkbkx",
           "xkkkbkkkkkx",
           "xkkkkkkkkkx",
           ".xxxxxxxxx."];
  var el=document.getElementById('sprite');
  if(!el)return;
  map.forEach(function(row,r){
    row.split('').forEach(function(c,i){
      var s=document.createElement('span');
      if(c==='x')s.className='on';
      if(r===3&&(i===3||i===7))s.className='eye';
      el.appendChild(s);
    });
  });
})();
