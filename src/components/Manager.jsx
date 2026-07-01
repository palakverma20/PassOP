import { useRef, useState, useEffect } from "react";
import {v4 as uuidv4} from "uuid";
const Manager = () => {
  const ref = useRef();
  const passref = useRef();
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passArray, setPassArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPassArray(JSON.parse(passwords));
    }
  }, []);

  const showPassword = () => {
    if (ref.current.src.includes("icons/view.png")) {
      ref.current.src = "icons/hide.png";
      passref.current.type = "text";
    } else {
      ref.current.src = "icons/view.png";
      passref.current.type = "password";
    }
  };

  const savePassword = () => {
    setPassArray([...passArray, {...form,id:uuidv4()}]);
    localStorage.setItem("passwords", JSON.stringify([...passArray, {...form,id:uuidv4()}]));
    setForm({ site: "", username: "", password: "" });
  };

  const deletePassword = (id) => {
    let c = confirm("Do you really want to delete this password?");
    if(c){
    setPassArray(passArray.filter(item=>item.id!==id));
    localStorage.setItem("passwords", JSON.stringify(passArray.filter(item=>item.id!==id)));
    }
  };

  const editPassword = (id) => {
    setForm(passArray.filter(item=>item.id===id)[0]);
    setPassArray(passArray.filter(item=>item.id!==id));
    localStorage.setItem("passwords", JSON.stringify(passArray.filter(item=>item.id!==id)));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className="relative min-h-[87vh]">
        <div className="absolute inset-0 -z-10 min-h-[87vh] w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
        <div className="mx-auto my-6 max-w-4xl px-15 pb-8 max-[500px]:px-5 max-[400px]:px-2">
          <h1 className="font-bold sm:text-xl text-2xl text-center">
            <span className="text-green-900">&lt;</span>
            <span>Pass</span>
            <span className="text-green-900">OP/&gt;</span>
          </h1>
          <p className="text-center text-green-950 text-sm">
            Your own password manager
          </p>
          <div className="flex flex-col my-6 gap-3 items-center">
            <input
              onChange={handleChange}
              value={form.site}
              name="site"
              id="site"
              className="myinput"
              type="text"
              placeholder="Enter website URL"
            />
            <div className="flex sm:flex-row flex-col w-full gap-3">
              <input
                onChange={handleChange}
                value={form.username}
                name="username"
                id="username"
                className="myinput"
                type="text"
                placeholder="Enter username"
              />
              <div className="relative w-full">
                <input
                  onChange={handleChange}
                  value={form.password}
                  name="password"
                  id="password"
                  className="myinput"
                  type="password"
                  placeholder="Enter password"
                  ref={passref}
                />
                <span
                  className="absolute right-1 top-1 px-2 cursor-pointer"
                  onClick={showPassword}
                >
                  <img ref={ref} width={24} src="icons/view.png" alt="view" />
                </span>
              </div>
            </div>
            <button
              onClick={savePassword}
              className="flex items-center gap-2 justify-center bg-green-500 rounded-full w-fit px-5 py-1 my-3 hover:bg-green-600"
            >
              <lord-icon
                className="sm:h-7 h-6"
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="hover"
              ></lord-icon>
              <span>Save Password</span>
            </button>
          </div>

          <div className="my-10">
            <h2 className="my-2 font-medium sm:text-left text-center">Your Passwords</h2>
            {passArray.length === 0 && (
              <div className="my-3 text-sm">No passwords to show</div>
            )}
            {passArray.length != 0 && (
              <table className="table-auto w-full rounded-md overflow-hidden">
                <thead className="bg-green-700 text-white">
                  <tr>
                    <th className="py-1 max-[500px]:text-sm">Website URL</th>
                    <th className="py-1 max-[500px]:text-sm">Username</th>
                    <th className="py-1 max-[500px]:text-sm">Password</th>
                    <th className="py-1 max-[500px]:text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-green-100">
                  {passArray.map((item) => {
                    return (
                      <tr key={item.id}>
                        <td className="max-[500px]:text-sm text-center sm:min-w-30 py-0.5">
                          <a href={item.site} target="_blank">
                            {item.site}
                          </a>
                        </td>
                        <td className="max-[500px]:text-sm text-center sm:min-w-30 py-0.5">
                          {item.username}
                        </td>
                        <td className="max-[500px]:text-sm text-center sm:min-w-30 py-0.5">
                          {item.password}
                        </td>
                        <td className="max-[500px]:text-sm text-center sm:min-w-30 py-0.5">
                          <span className="mx-2 max-[600px]:mx-1">
                            <lord-icon onClick={()=>{editPassword(item.id)}}
                              src="https://cdn.lordicon.com/vwzukuhn.json"
                              trigger="hover"
                              stroke="bold"
                              colors="primary:#121331,secondary:#0a5c15,tertiary:#ffc738,quaternary:#ebe6ef"
                              className="w-[27px] h-[27px] max-[400px]:w-[22px] max-[400px]:h-[22px]"
                            ></lord-icon>
                          </span>
                          <span className="mx-2 max-[600px]:mx-1">
                            <lord-icon onClick={()=>{deletePassword(item.id)}}
                              src="https://cdn.lordicon.com/sxhqklqh.json"
                              trigger="hover"
                              stroke="bold"
                              colors="primary:#121331,secondary:#0a5c15,tertiary:#646e78"
                              className="w-[27px] h-[27px] max-[400px]:w-[22px] max-[400px]:h-[22px]"
                            ></lord-icon>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;
