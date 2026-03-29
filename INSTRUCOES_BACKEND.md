# Instruções para o Google Sheets (Backend)

Siga estes passos para conectar seu site ao Google Sheets:

1. Crie uma nova planilha no Google Sheets.
2. No menu superior, vá em **Extensões** > **Apps Script**.
3. Apague todo o código que estiver lá e cole o seguinte:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Adiciona uma nova linha com os dados recebidos
    sheet.appendRow([
      new Date(), 
      data.name, 
      data.email, 
      data.guests, 
      data.message
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Opcional: Adiciona cabeçalhos se a planilha estiver vazia
function setup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Data/Hora', 'Nome', 'E-mail', 'Acompanhantes', 'Mensagem']);
  }
}
```

4. Clique no ícone de salvar (disquete) e dê um nome como "RSVP Lançamento".
5. Clique em **Implantar** (botão azul) > **Nova implantação**.
6. Selecione o tipo de implantação: **App da Web**.
7. Preencha as configurações:
   - Descrição: "Backend RSVP"
   - Executar como: **Você (seu e-mail)**
   - Quem tem acesso: **Qualquer pessoa** (Isso é necessário para o site conseguir enviar dados).
8. Clique em **Implantar**. Autorize o acesso se solicitado.
9. Copie a **URL do App da Web** que aparecerá.
10. Abra o arquivo `script.js` no seu projeto e substitua o valor de `GOOGLE_SCRIPT_URL` pela URL que você copiou.
