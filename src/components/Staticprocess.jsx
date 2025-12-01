import { useState } from "react";
import viratImg from "../assets/images/virat.png";
import dhoniImg from "../assets/images/dhoni.png";

const Staticprocess = () => {
  const [player, setPlayer] = useState(null);

  const virat =
    "Virat Kohli was born on November 5, 1988, in Delhi, India. He grew up in Delhi and was one of the first to train at the West Delhi Cricket Academy. He was the highest run scorer in the 2003–04 Vijay Merchant Trophy.";
  const dhoni =
    "MS Dhoni is a legendary Indian cricketer known for his calm leadership. He led India to victory in the 2007 T20 World Cup, 2011 World Cup, and 2013 Champions Trophy.";

  return (
    <>
    <center>
      <div className="one">
        <h2>Day 4</h2>
       
      </div>

      <div className="two">
        {
          player === "viratImg" ? (
            <img src={viratImg} alt="virat" />
          ) : player === "dhoniImg" ? (
            <img src={dhoniImg} alt="dhoni" />
          ) : player === "viratAbout" ? (
            <p>{virat}</p>
          ) : player === "dhoniAbout" ? (
            <p>{dhoni}</p>
          ) : null
        }
      </div>

      <div className="three">
        <button onClick={() => setPlayer("viratImg")}>VIRAT</button>
        <button onClick={() => setPlayer("dhoniImg")}>DHONI</button>
      </div>

      <div className="four">
        <button onClick={() => setPlayer("viratAbout")}>ABOUT VIRAT</button>
        <button onClick={() => setPlayer("dhoniAbout")}>ABOUT DHONI</button>
      </div>

      </center>
    </>
  );
};

export default Staticprocess;
