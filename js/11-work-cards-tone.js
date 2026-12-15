/* work cards: ratio follows the image (no crop); light/dark tone auto if not set */
(function(){
  function tone(im,c){
    if(c.dataset.tone)return;
    try{var k=document.createElement('canvas');k.width=k.height=16;var x=k.getContext('2d');x.drawImage(im,0,0,16,16);
      var d=x.getImageData(0,0,16,16).data,t=0;for(var i=0;i<d.length;i+=4)t+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
      c.dataset.tone=(t/256<130)?'dark':'light'}catch(e){c.dataset.tone='light'}}
  document.querySelectorAll('.wc').forEach(function(c){
    var im=c.querySelector('.shot img.cover');if(!im)return;
    function fit(){if(im.naturalWidth){c.style.setProperty('--ar',im.naturalWidth+' / '+im.naturalHeight);tone(im,c)}}
    if(im.complete)fit();else im.addEventListener('load',fit)
  })
})();
