function Imagem(context){
this.context = context;
this.x = 0;
this.y = 0;
this.velocidadeX = 0;
this.velocidadeY = 0;
this.img = new Image ();
this.img.src = '';  
}

Imagem.prototype = {

atualizar: function(){
var ctx = this.context;
if (this.x < 0 || this.x > ctx.canvas.width - this.img.width)
    this.velocidadeX *= -1;
if (this.y < 0 || this.y > ctx.canvas.height - this.img.height)
    this.velocidadeY *= -1;
this.x += this.velocidadeX;
this.y += this.velocidadeY;
},

desenhar: function(){
        this.context.drawImage(this.img, this.x, this.y);
}
}