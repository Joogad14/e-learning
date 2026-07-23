const EmailButton = (text, url) => {
  return `
    <div
      style="
        text-align: center;
        margin: 40px 0;
      ">

      <a
        href="${url}"
        style="
          display: inline-block;
          background: #6D28D9;
          color: white;
          padding: 16px 40px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 18px;
          font-weight: bold;
        ">

        ${text}

      </a>

    </div>
  `;
};

export default EmailButton;