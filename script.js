function responder() {
  let pergunta = document.getElementById("pergunta").value.toLowerCase();
  let resposta = "KUMBU-AI:\n";

  if (pergunta.includes("iva")) {
    resposta += "- É um imposto sobre vendas.\n";
    resposta += "- Quem vende cobra.\n";
    resposta += "- O valor é entregue ao Estado.";
  } else {
    resposta += "Pergunta fora do meu foco. Posso ajudar em estudos e pequenos negócios.";
  }

  document.getElementById("resposta").innerText = resposta;
}