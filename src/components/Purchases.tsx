import ProductCard from "./ProductCard";
import ViewAllButton from "@/components/ViewAllButton";
import database from "@/data/database.json";

const Purchases = () => {
  const userPurchases = database.users[0].purchases
    .map((purchase) => {
      const product = database.products.find(
        (product) => product.id === purchase.id
      );
      if (!product) return undefined;
      const { discountPercent, ...rest } = product;
      void discountPercent;
      return rest;
    })
    .filter((item) => item !== undefined);

  return (
    <section>
      <div className="flex flex-col justify-center xl:max-w-[1208px]">
        <div className="mb-4 md:mb-8 xl:mb-10 flex flex-row justify-between text-[#414141]">
          <h2 className="text-2xl xl:text-4xl text-left font-bold">
            Покупали раньше
          </h2>
          <ViewAllButton btnText="Все покупки" href="/purchases" />
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 xl:gap-10 justify-items-center">
          {userPurchases.map((item, index) => (
            <li
              key={item.id}
              className={`
                ${index >= 4 ? "hidden" : ""}
                ${index >= 3 ? "md:hidden xl:block" : ""}
                ${index >= 4 ? "xl:hidden" : ""}
              `}
            >
              <ProductCard {...item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Purchases;