const EmailHeader = (title) => {
  return `
    <div
      style="
      background:linear-gradient(135deg,#5B21B6,#7C3AED);
      color:white;
      text-align:center;
      padding:45px;
      ">

      <h1
      style="
      margin:0;
      font-size:34px;
      ">
      JMEdusphere
      </h1>

      <p
      style="
      margin-top:12px;
      font-size:18px;
      opacity:.9;
      ">
      ${title}
      </p>

    </div>
  `;
};

export default EmailHeader;