const EmailLayout = ({ title, content }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <style>
      body{
        margin:0;
        padding:0;
        background:#f4f6fb;
        font-family:Arial, Helvetica, sans-serif;
      }

      .container{
        max-width:650px;
        margin:40px auto;
        background:#ffffff;
        border-radius:16px;
        overflow:hidden;
        box-shadow:0 8px 25px rgba(0,0,0,.08);
      }

      .content{
        padding:40px;
      }
    </style>
  </head>

  <body>

    <div class="container">

      {{HEADER}}

      <div class="content">

        ${content}

      </div>

      {{FOOTER}}

    </div>

  </body>
  </html>
  `;
};

export default EmailLayout;