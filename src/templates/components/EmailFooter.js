const currentYear = new Date().getFullYear();

const EmailFooter = () => {
  return `
    <div
      style="
      background:#f8f8f8;
      text-align:center;
      padding:30px;
      color:#666;
      font-size:14px;
      ">

      <p>
        © ${currentYear} JMEdusphere
      </p>

      <p>
        Empowering Education Through Technology
      </p>

    </div>
  `;
};

export default EmailFooter;