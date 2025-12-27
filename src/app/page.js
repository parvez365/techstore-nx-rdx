import Container from "@/components/layer/Container";
import Banner from "@/components/Banner";
import ProductCard from "@/features/products/ProductCard";
 
export default function Home() {
  return (
    <>
      <Container>
        <Banner />
        <div className="my-12">
          <ProductCard startLimit={0} endLimit={10} />
        </div>
      </Container>
    </>
  );
}