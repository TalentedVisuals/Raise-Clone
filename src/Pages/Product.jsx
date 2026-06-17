import product from "/Utilities/IMG/shubham-dhage-rzqjQjGvOBQ-unsplash.jpg"

export default function Product() {
  return (
    <section style={{ padding: 24, display: "flex", justifyContent: "space-between" }}>
      <div><h1>Our Product</h1>
      <p>A frictionless contractor placement experience for everyone.</p></div>
      <div>
        <img src={product} alt="" style={{ height: "300px"}} />
      </div>
    </section>
  );
}
