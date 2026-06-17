
import { Form, useActionData } from "react-router";

export default function SectionSeven() {
  const actionData = useActionData(); 

  return (
    <section className="seventh-section">
      <div>
        <h1 className="seventh-section-header-text">
          <span className="desktopText">Get a quote and have your <br /> recruitment funding in <br />place tomorrow...</span>
          <span className="mobileText">Get a quote and have <br />  your recruitment funding <br /> in place tomorrow...</span>
        </h1>

        {actionData?.ok && (
          <p style={{ marginTop: 12, fontWeight: "bold" }}>{actionData.message}</p>
        )}

        <Form className="quote-form" method="post" replace>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name<span className="raleway">*</span></label>
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                className="placeholder"
                aria-invalid={!!actionData?.errors?.firstName}
                aria-describedby="firstName-error"
              />
              {actionData?.errors?.firstName && (
                <small id="firstName-error" style={{ color: "crimson" }}>
                  {actionData.errors.firstName}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email<span className="raleway">*</span></label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="placeholder"
                aria-invalid={!!actionData?.errors?.email}
                aria-describedby="email-error"
              />
              {actionData?.errors?.email && (
                <small id="email-error" style={{ color: "crimson" }}>
                  {actionData.errors.email}
                </small>
              )}
            </div>
          </div>

           <div className="form-checkbox">
            
           <div><input type="checkbox" id="agree" name="agree" /> </div>
            
            <label htmlFor="agree" className="agree-text">
              <span className="desktopText">I<span className="raleway">'</span>ve agreed to the Terms of Service and Privacy Policy<span className="raleway">*</span></span>
              <span className="mobileText">I<span className="raleway">'</span>ve agreed to the Terms of Service and <br /> Privacy Policy<span className="raleway">*</span></span>
            </label>
          </div> 
           <div>{actionData?.errors?.agree && (
            <small style={{ color: "crimson", display: "block", marginBottom: 12 }}>
              {actionData.errors.agree}
            </small>
          )}</div> 

          <div><input type="submit" value="SUBMIT" className="btn quote-btn form-button" /></div>
        </Form>
      </div>

      <div className="womanimg">
        <img src="/Utilities/IMG/raise woman 2.png" alt="" className="seventh-section-img" />
      </div>
    </section>
  );
}
