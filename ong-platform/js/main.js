
// main.js - small utilities: set year, input masks for CPF/phone/CEP, simple client-side validation feedback
document.addEventListener('DOMContentLoaded', function(){
  // set year in footer(s)
  var y = new Date().getFullYear();
  [document.getElementById('ano'),document.getElementById('ano2'),document.getElementById('ano3')].forEach(function(el){
    if(el) el.textContent = y;
  });

  // simple mask helpers
  function setMask(el, fn){
    if(!el) return;
    el.addEventListener('input', function(e){ var val = el.value; el.value = fn(val); });
  }

  function maskCPF(v){
    return v.replace(/\D/g,'')
            .replace(/(\d{3})(\d)/,'$1.$2')
            .replace(/(\d{3})(\d)/,'$1.$2')
            .replace(/(\d{3})(\d{1,2})$/,'$1-$2')
            .slice(0,14);
  }
  function maskPhone(v){
    v = v.replace(/\D/g,'').slice(0,11);
    if(v.length <= 10) return v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3').trim();
    return v.replace(/(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3');
  }
  function maskCEP(v){
    return v.replace(/\D/g,'').replace(/(\d{5})(\d)/,'$1-$2').slice(0,9);
  }

  setMask(document.getElementById('cpf'), maskCPF);
  setMask(document.getElementById('telefone'), maskPhone);
  setMask(document.getElementById('cep'), maskCEP);

  // form validation: use HTML5 constraint API but show messages for screen readers
  var form = document.getElementById('form-cadastro');
  if(form){
    form.addEventListener('submit', function(e){
      if(!form.checkValidity()){
        e.preventDefault();
        // find first invalid field and focus it
        var first = form.querySelector(':invalid');
        first.focus();
        var feedback = document.getElementById('feedback');
        if(feedback){
          feedback.textContent = 'Por favor corrija os campos em destaque antes de enviar.';
        }
        return false;
      } else {
        e.preventDefault(); // prevent real submit for demo
        var feedback = document.getElementById('feedback');
        if(feedback){
          feedback.textContent = 'Cadastro enviado com sucesso (demo). Obrigado!';
        }
        form.reset();
      }
    });
  }
});
