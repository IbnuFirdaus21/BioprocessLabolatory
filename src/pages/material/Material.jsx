import Reveal from "../../components/Reveal";
import MaterialCard from "../../components/material/MaterialCard";
import { daftarMateri } from "../../services/materialService";
import { useAsyncData } from "../../hooks/useAsyncData";
import "../../components/material/Material.css";

function Material() {
  const { data, failed } = useAsyncData(daftarMateri);

  return (
    <section id="material" className="study">
      <div className="study-wrap study-wide">
        <Reveal>
          <p className="study-eyebrow">Practicum Module</p>
          <h1>Materials</h1>
          <p>Download the module and watch the explanatory video before the practicum session begins.</p>
        </Reveal>

        {failed && <p>Could not load the materials.</p>}
        <div className="material-grid">
          {data?.map((item, i) => (
            <MaterialCard key={item.id} item={item} delay={(i % 3) * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Material;
