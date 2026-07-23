import EmailLayout from "./components/EmailLayout";
import EmailHeader from "./components/EmailHeader";
import EmailFooter from "./components/EmailFooter";
import EmailButton from "./components/EmailButton";

const welcomeEmail = (fullName) => {

  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
 

  const content = `

    <h2
      style="
      color:#333;
      font-size:28px;
      margin-bottom:20px;
      ">

      Dear ${fullName}, 

    </h2>

    <p
      style="
      font-size:17px;
      line-height:1.8;
      color:#555;
      ">

      Welcome to <strong>JMEdusphere</strong>

      <br><br>

      Your account has been successfully created and you're now part of our growing academic community.

      <br><br>

      To continue, kindly complete your student profile.

    </p>

    ${EmailButton(
      "Complete Your Profile",
      `${appUrl}/student/login`
    )}

    <div
      style="
      background:#F5F3FF;
      border-left:5px solid #6D28D9;
      padding:20px;
      border-radius:10px;
      margin-top:30px;
      ">

      <h3
        style="
        margin-top:0;
        color:#5B21B6;
        ">
        What's Next?
      </h3>

      <ul
        style="
        line-height:2;
        color:#555;
        ">

        <li>Complete your student profile.</li>

        <li>Select your institution during profile completion.</li>

        <li>Access your personalized dashboard.</li>

        <li>Explore JMEdusphere's academic features.</li>

      </ul>

    </div>

    <p
      style="
      margin-top:35px;
      color:#777;
      line-height:1.8;
      ">

      If you did not create this account, kindly ignore this email or contact our support team immediately.

    </p>

    <div
  style="
    margin-top:35px;
    padding:20px;
    background:#FAFAFA;
    border-radius:10px;
    text-align:center;
  ">

  <h3 style="margin-top:0;color:#5B21B6;">
    Need Help?
  </h3>

  <p style="color:#666;line-height:1.8;">
    If you have any questions or encounter any issues,
    our support team is always ready to assist you.
  </p>

  <p style="font-weight:bold;color:#6D28D9;">
    support.jmedusphere@gmail.com
  </p>

</div>

  `;

  return EmailLayout({
    title: "Welcome to JMEdusphere🎉",
    content,
  })
    .replace("{{HEADER}}", EmailHeader("Welcome to JMEdusphere"))
    .replace("{{FOOTER}}", EmailFooter());

};

export default welcomeEmail;