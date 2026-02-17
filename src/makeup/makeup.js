import { useState } from "react";
import "./makeup.css";

const Makeup = () => {
  const datas = [
    {
      name: "Face Primer",
      id: 1,
      text: " 1 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo.",
    },
    {
      name: "Foundation",
      id: 2,
      text: " 2 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo. 4 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo.",
    },
    {
      name: "BB Cream",
      id: 3,
      text: "3 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo. 4 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo.",
    },
    {
      name: "Concealer",
      id: 4,
      text: "4 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo . 4 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo.",
    },
    {
      name: "Blush",
      id: 5,
      text: " 5 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo. 4 Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla possimus voluptate eum saepe inventore voluptatibus, perferendis quasi ipsum accusantium. Voluptatum corporis cum asperiores aliquam explicabo.",
    },
  ];

  const [index , setIndex] = useState(3)

  const [dark , setDark] = useState(false)

  return (
    <div className={dark == true ? "dark_theme container" : "container"}>
      <header>
        <h1>MakeUp Essentials</h1>
        <p>The ultimate guide to creating the ultimate makeup collection</p>
        <i onClick={() => setDark(!dark)} className={dark == true ? "fa-solid fa-sun" : "fa-solid fa-moon"}> </i>
      </header>
      <main>
        <div className="tabs">
          {datas.map((data) => {
            return (
              <div onClick={() => setIndex(data.id)} className={data.id == index ? "tab active" : "tab"} key={data.id}>
                {data.name}
              </div>
            );
          })}
        </div>
        <div className="tabs_text">
          <div className="text">
            <h1>{datas[index -1].name}</h1>
            <p>{datas[index -1].text}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Makeup;
