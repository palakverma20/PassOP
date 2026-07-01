const About = () => {
  return (
    <div>
      <div class="absolute inset-0 -z-10 min-h-screen w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
      <div className="mx-auto my-6 px-10 py-3 max-w-3xl">
        <h1 className="font-bold text-2xl max-[450px]:text-xl text-center my-3">
          <span className="text-xl max-[450px]:text-lg">About - </span>
          <span className="text-green-900">&lt;</span>
          <span>Pass</span>
          <span className="text-green-900">OP/&gt;</span>
        </h1>
        <div className="text-center my-6 flex flex-col gap-4">
          <p>
            Our Password Manager is designed to help you store, organize, and
            protect your passwords in one secure place. Instead of remembering
            dozens of different passwords, you only need to login to{" "}
            <span className="text-green-900">&lt;</span>
            <span>Pass</span>
            <span className="text-green-900">OP/&gt;</span> to access your
            vault.
          </p>

          <p>
            With strong encryption and a user-friendly interface, the
            application keeps your credentials safe while allowing quick and
            convenient access whenever needed. You can securely save login
            details, generate strong passwords, and manage all your accounts
            with confidence.
          </p>

          <p>
            Our goal is to make online security simple, reliable, and accessible
            for everyone, helping users protect their digital identities from
            unauthorized access and cyber threats.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
