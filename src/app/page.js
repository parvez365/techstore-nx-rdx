import Container from "@/components/layer/Container";
import Banner from "@/components/Banner";
import ProductCard from "@/features/products/ProductCard";
 
export default function Home() {
  return (
    <>
      <Banner />
      <Container>
        <div className="my-12">
          <ProductCard />
        </div>
      </Container>
    </>
  );
}