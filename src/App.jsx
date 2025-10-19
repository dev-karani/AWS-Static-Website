
export default function SetupJourney() {
  const container = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to bottom right, #f8fafc, #e2e8f0)",
    padding: "2rem",
  };

  const card = {
    maxWidth: "",
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    padding: "2rem 3rem",
    textAlign: "center",
    fontFamily: "'Inter', system-ui, sans-serif",
  };

  const heading = {
    fontSize: "1.8rem",
    fontWeight: "600",
    marginBottom: "1rem",
    color: "#1e293b",
  };

  const paragraph = {
    fontSize: "1rem",
    color: "#334155",
    lineHeight: "1.6",
    marginBottom: "1rem",
  };

  const button = {
    display: "inline-block",
    marginTop: "1.5rem",
    backgroundColor: "#111827",
    color: "white",
    padding: "0.75rem 1.5rem",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "500",
    transition: "background 0.3s ease",
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={heading}>AWS Amplify development</h1>

        <p style={paragraph}>
          I began by securing my AWS environment using <strong>IAM Identity Center</strong>, 
          creating temporary sign-in credentials and configuring my <strong>AWS CLI</strong>  
          locally for development.
        </p>

        <p style={paragraph}>
          I then set up my AWS profile for Amplify development, granting 
          appropriate permission sets to give <strong> AWS Amplify</strong> full access for 
          backend and deployment management.
        </p>

        <p style={paragraph}>
          Once everything was ready, I built and deployed my <strong>React website</strong> 
          through AWS Amplify — completing a smooth end-to-end cloud deployment from 
          configuration to live hosting.
        </p>

        <a href="https://main.d13j55btknyco1.amplifyapp.com/" style={button}>
          View Deployment →
        </a>
      </div>
    </div>
  );
}

