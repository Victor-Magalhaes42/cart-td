function gerarTexto() {
  const livroInicio = document.getElementById("livroInicio").value;
  const folhaInicio = document.getElementById("folhaInicio").value;
  const termoInicio = document.getElementById("termoInicio").value;
  const dataInicio = formatarData(document.getElementById("dataInicio").value);
  const livroFim = document.getElementById("livroFim").value;
  const folhaFim = document.getElementById("folhaFim").value;
  const termoFim = document.getElementById("termoFim").value;
  const dataFim = formatarData(document.getElementById("dataFim").value);
  const crc = document.getElementById("crc").value;
  const sirc = document.getElementById("sirc").value;

  let texto = "";

  const buscaManual = `Realizamos busca manual com base na data fornecida no pedido, do Livro ${livroInicio}, Folha ${folhaInicio}, Termo nº ${termoInicio}, em ${dataInicio}, até o Livro ${livroFim}, Folha ${folhaFim}, Termo nº ${termoFim}, em ${dataFim}, sem localizar o registro.`;

  const sistemasLocalizados = [];
  if (crc === "outro") sistemasLocalizados.push("Central de Informações do Registro Civil - CRC");
  if (sirc === "outro") sistemasLocalizados.push("Sistema Nacional de Informações de Registro Civil - SIRC");

  if (sistemasLocalizados.length > 0) {
    texto = `${buscaManual} Posteriormente, realizamos busca nos sistemas, sendo localizado em ${sistemasLocalizados.join(" e ")}, apontando para outro cartório. Prosseguimos com a rejeição do pedido.`;
  } else {
    texto = `Realizamos busca nos sistemas Central de Informações do Registro Civil - CRC e Sistema Nacional de Informações de Registro Civil - SIRC, sem retorno de resultados. ${buscaManual} Prosseguimos com a rejeição do pedido.`;
  }

  if (texto.length > 500) {
    texto = texto.slice(0, 497) + "...";
  }

  document.getElementById("output").innerText = texto;
  document.getElementById("charCount").innerText = `Caracteres: ${texto.length}/500`;
}

function formatarData(dataISO) {
  if (!dataISO) return "";
  const [ano, mes, dia] = dataISO.split("-");
  return `${dia}/${mes}/${ano}`;
}

function copiarTexto() {
  const texto = document.getElementById("output").innerText;
  if (!texto) return;
  navigator.clipboard.writeText(texto).then(() => {
    alert("Texto copiado para a área de transferência!");
  }).catch(() => {
    alert("Não foi possível copiar o texto.");
  });
}

function limparCampos() {
  const campos = [
    "livroInicio", "folhaInicio", "termoInicio", "dataInicio",
    "livroFim", "folhaFim", "termoFim", "dataFim",
    "crc", "sirc"
  ];
  campos.forEach(id => {
    const el = document.getElementById(id);
    if (el.tagName === "SELECT") {
      el.selectedIndex = 0;
    } else {
      el.value = "";
    }
  });
  document.getElementById("output").innerText = "";
  document.getElementById("charCount").innerText = "";
}

function toggleMenu() {
  const nav = document.querySelector(".nav-links");
  nav.classList.toggle("show");
}


