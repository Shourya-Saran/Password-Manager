import React, { useEffect, useState, useRef } from "react";
import { Eye, EyeOff } from "lucide-react";
import AddIcon from "../assets/add.svg";
import CopyIcon from "../assets/copy.png";
import { ToastContainer, toast } from "react-toastify";
import Lottie from "lottie-react";
import editanimation from "../assets/wired-outline-35-edit-hover-circle.json";
import deleteanimation from "../assets/wired-outline-185-trash-bin-hover-empty.json";
import {v4 as uuidv4} from "uuid";



const Home = () => {
  const [editId, setEditId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);
  const [errorFields, setErrorFields] = useState({});
  const editRef = useRef([]);
  const deleteRef = useRef([]);
  const getPasswords = async() => {
    let req = await fetch("http://localhost:3000/")
    let passwords = await req.json();
    console.log(passwords)
    setpasswordArray(passwords);
  }


  useEffect(() => {
    getPasswords();
  }, []);

  
  const handleDelete = async (id) => {
  let c = confirm("Do you really want to delete this password?");
  if (c) {
    setpasswordArray(passwordArray.filter(item => item.id !== id))
    await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({...form , id})
    });

    toast("Password Deleted 🗑️", {
      position: "top-right",
      autoClose: 2000
  });
  }
};


const handleEdit = (id) => {
  const toEdit = passwordArray.find(i => i.id === id);
  if (toEdit) {
    setform(toEdit);
    setEditId(id);
  }
};





const SavePassword = async () => {
  let errors = {
    site: !form.site,
    username: !form.username,
    password: !form.password,
  };
  setErrorFields(errors);
  if (errors.site || errors.username || errors.password) return;

  if (editId) {
    await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editId }),
    });

    const updatedEntry = { ...form, id: editId };
    setpasswordArray([...passwordArray.filter(item => item.id !== editId), updatedEntry]);

    await fetch("http://localhost:3000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedEntry),
    });

    toast("Password Updated ✏️", { autoClose: 2000 });
    setEditId(null);
  } else {
    const newEntry = { ...form, id: uuidv4() };
    setpasswordArray([...passwordArray, newEntry]);

    await fetch("http://localhost:3000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEntry),
    });

    toast("Password Saved 💾", { autoClose: 2000 });
  }

  setform({ site: "", username: "", password: "" });
};



  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-green-100 w-full">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="mx-auto  max-w-6xl">
        <div className="text-white p-4 flex flex-col gap-2">
          <h1 className="text-3xl mx-auto">
            <span className="text-green-600">&lt;</span>
            <span className="font-bold text-black">Pass</span>
            <span className="font-medium text-green-600">Op/&gt;</span>
          </h1>
          <p className="text-slate-600 font-bold mx-auto">
            Your Own Password Manager
          </p>
          <input
            name="site"
            onChange={handleChange}
            value={form.site}
            type="text"
            placeholder="Enter Webisite URL"
            className={` ${
              errorFields.site
                ? "border-red-500 animate-shake"
                : "border-green-300"
            }  h-8 px-2 text-black bg-white rounded-3xl w-full border-2 my-2 border-green-300 hover:border-green-500 focus:outline-none focus:border-green-500}`}
          ></input>
          <div className="flex gap-4 ">
            <input
              name="username"
              onChange={handleChange}
              value={form.username}
              type="text"
              placeholder="Enter Username"
              className={`  ${
                errorFields.username
                  ? "border-red-500 animate-shake"
                  : "border-green-300"
              } h-8 w-full text-black border-2 bg-white rounded-3xl border-green-300 px-2 hover:border-green-500 focus:outline-none focus:border-green-500`}
            ></input>
            <div className="relative">
              <input
                name="password"
                onChange={handleChange}
                value={form.password}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={`  ${
                  errorFields.password
                    ? "border-red-500 animate-shake"
                    : "border-green-300"
                } h-8 w-full text-black border-2 bg-white rounded-3xl border-green-300 px-2 hover:border-green-500 focus:outline-none focus:border-green-500`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 cursor-pointer"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center w-100 mx-auto ">
          <button
            onClick={SavePassword}
            className="hover:font-bold flex justify-center items-center gap-2 bg-green-400 rounded-3xl w-45 h-12 font-medium cursor-pointer"
          >
            Save Password <img className="w-5 h-5" src={AddIcon} alt="Add" />
          </button>
        </div>

        <div className="flex justify-center">
          <p className="font-bold text-2xl my-10">Your Passwords</p>
        </div>

        {passwordArray.length === 0 && (
          <div className="font-bold text-2xl">No Passwords to display</div>
        )}
        {passwordArray.length != 0 && (
          <div className="py-15">
            <table className="table-auto w-full font-light border border-black">
              <thead className="bg-green-100 text-white text-sm">
                <tr>
                  <th className="bg-green-600 px-4 py-2 font-medium border-black border-2">
                    Website
                  </th>
                  <th className="bg-green-600 px-4 py-2 border-black border-2">
                    Username
                  </th>
                  <th className="bg-green-600 px-4 py-2 border-2 border-black">
                    Password
                  </th>
                  <th className="bg-green-600 px-4 py-2 border-2 border-black">
                    Operations
                  </th>
                </tr>
              </thead>
              <tbody className="">
                {passwordArray.map((item, index) => {
                      if (!deleteRef.current[index]) {
                        deleteRef.current[index] = React.createRef();
                      }
                      if(!editRef.current[index]) {
                        editRef.current[index] = React.createRef();
                      }
                  return (
                    
                    <tr key={index}>
                      <td className="bg-white font-medium h-10 border-2 text-center">
                        <div className="flex items-center justify-center gap-2 max-w-[150px] mx-auto">
                          <span className="truncate max-w-[100px]">
                            {item.site}
                          </span>
                          <button
                            onClick={() => {
                              toast("Copied to clipboard 📋!!", {
                                position: "top-right",
                                autoClose: 2000,
                                hideProgressBar: false,
                                closeOnClick: false,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined,
                                theme: "light",
                              });
                              navigator.clipboard.writeText(item.site);
                            }}
                            type="button"
                          >
                            <img
                              src={CopyIcon}
                              alt="Copy"
                              className="w-5 h-5 cursor-pointer"
                            />
                          </button>
                        </div>
                      </td>

                      <td className="bg-white font-medium h-10 border-2 text-center overflow-x-hidden">
                        <div className="flex justify-center items-center max-w-[150px] mx-auto">
                          <span className="truncate max-w-[100px]">{item.username}</span>
                          <button
                            onClick={() => {
                              toast("Copied to clipboard 📋!!", {
                                position: "top-right",
                                autoClose: 2000,
                                hideProgressBar: false,
                                closeOnClick: false,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined,
                                theme: "light",
                              });
                              navigator.clipboard.writeText(item.username);
                            }}
                            type="button"
                          >
                            <img
                              src={CopyIcon}
                              alt="Copy"
                              className="w-5 h-5 cursor-pointer"
                            />
                          </button>
                        </div>
                      </td>
                      <td className="bg-white font-medium h-10 border-2 text-center">
                        <div className="max-w-[150px] text-overflow-hidden  overflow-x-hidden flex gap-4 mx-auto">
                          <span className="truncate max-w-[100px] mx-auto">
                            {item.show
                              ? item.password
                              : "•".repeat(item.password.length)}
                          </span>
                          <button
                            onClick={() => {
                              const updated = [...passwordArray];
                              updated[index].show = !updated[index].show;
                              setpasswordArray(updated);
                            }}
                            className="text-black cursor-pointer"
                          >
                            {item.show ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                                                  <button
                            onClick={() => {
                              toast("Copied to clipboard 📋!!", {
                                position: "top-right",
                                autoClose: 2000,
                                hideProgressBar: false,
                                closeOnClick: false,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined,
                                theme: "light",
                              });
                              navigator.clipboard.writeText(item.password);
                            }}
                            type="button"
                          >
                            <img
                              src={CopyIcon}
                              alt="Copy"
                              className="w-5 h-5 cursor-pointer"
                            />
                          </button>
                        </div>
                      </td>
                      <td className="bg-white font-medium h-10 border-2 text-center">
                        <div className="btns flex justify-center items-center gap-7">
                          <button
                            onClick={() => handleEdit(item.id)}
                            onMouseEnter={() => editRef.current[index]?.current?.play()}
                            onMouseLeave={() => editRef.current[index]?.current?.stop()}
                          >
                            <Lottie
                              className="w-8 h-8 cursor-pointer "
                              animationData={editanimation}
                              lottieRef={editRef.current[index]}
                              loop={false}
                              autoplay={false}
                            />
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            onMouseEnter={() => deleteRef.current[index]?.current?.play()}
                            onMouseLeave={() => deleteRef.current[index]?.current?.stop()}
                          >
                            <Lottie
                              className="w-8 h-8 cursor-pointer "
                              animationData={deleteanimation}
                              lottieRef={deleteRef.current[index]}
                              loop={false}
                              autoplay={false}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
