const Contact = () => {
  return (
    <div>
      <div class="absolute inset-0 -z-10 min-h-screen w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
      <div className="mx-auto my-6 px-10 py-3 max-w-3xl">
        <h1 className="font-bold text-2xl max-[500px]:text-xl text-center my-3">Contact Us</h1>
        <p className="text-center max-[500px]:text-sm">
          Have questions, feedback, or need assistance? We're here to help.
        </p>
        <div className="my-6">
          <h1 className="text-lg font-semibold my-2">Get in Touch</h1>
          <p>
            <span className="flex gap-2">
              <lord-icon
                src="https://cdn.lordicon.com/gtvaxhwv.json"
                trigger="hover"
                stroke="bold"
                colors="primary:#121331,secondary:#ebe6ef,tertiary:#0a5c15,quaternary:#0a5c15"
                style={{ width: "28px", height: "28px" }}
              ></lord-icon>{" "}
              <span className="font-medium">Email:</span>
            {" "}
            <span>palak07.pv@gmail.com</span>
            </span>
          </p>
          <p className=""flex>
            <span className="flex gap-2">
              <lord-icon
                src="https://cdn.lordicon.com/fpvaxfly.json"
                trigger="hover"
                colors="primary:#0a5c15"
                style={{ width: "26px", height: "26px" }}
              ></lord-icon>{" "}
              <span className="font-medium">Phone:</span>
            {" "}
            <span>+91 94303 55633</span>
            </span>
          </p>
        </div>
        <div className="my-6">
          <h1 className="text-lg font-semibold my-2">Support Hours</h1>
          <p>
            <span className="font-medium">Monday - Friday:</span> 9:00 AM - 6:00
            PM (IST)
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
