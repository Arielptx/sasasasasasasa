const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbye8zn3t_-3G5-Gii6tanJDIdC3GP5WzzzndkWfI5aRSp-2o-WkUwtSNI6yCU2XL2n1/exec';

let datosGlobales = null;

document
  .getElementById('formulario')
  .addEventListener('submit', async (e) => {

    e.preventDefault();

    datosGlobales = {
      nombre: document.getElementById('nombre').value,
      celular: document.getElementById('celular').value,
      email: document.getElementById('email').value,
      tipoPagina: document.getElementById('tipoPagina').value,
      descripcion: document.getElementById('descripcion').value
    };

    abrirQR();

});

function abrirQR(){

  document.getElementById('qrModal').style.display = 'flex';

  document.getElementById('qrcode').innerHTML = '';

  new QRCode(document.getElementById('qrcode'), {
    text: JSON.stringify({
      negocio:'TuWeb',
      monto:'100 USD',
      cliente:datosGlobales.nombre
    }),
    width:200,
    height:200
  });

}

document
  .getElementById('btnPagado')
  .addEventListener('click', async ()=>{

    try{

      await fetch(SCRIPT_URL,{
        method:'POST',
        mode:'no-cors',
        headers:{
          'Content-Type':'text/plain;charset=utf-8'
        },
        body:JSON.stringify(datosGlobales)
      });

      document.getElementById('qrModal').style.display = 'none';

      Swal.fire({
        title:'Pago confirmado',
        text:'Pedido registrado',
        icon:'success'
      });

      document.getElementById('formulario').reset();

    }catch(error){

      Swal.fire({
        title:'Error',
        text:'No se pudo enviar',
        icon:'error'
      });

    }

});