export interface Product {
  name: string
  image: string
  price: number
}

export default function Products({
  sectionName,
  productsArray,
  sectionId,
}: {
  sectionName: string
  sectionId:string
  productsArray: Partial<Product>[]
}) {
  return (
    <section className="mx-[2rem] md:mx-[3rem] md:mt-[4rem] mt-[3rem] min-h-[50vh]" id={sectionId} >
      {/* Section header */}
      <div>
        <h3 className="mb-[2rem] text-5xl text-center text-[#41290c] md:my-[2rem] font-serif italic">{sectionName}</h3>
      </div>

      {/* Section body (grid of product cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-[repeat(2,auto)] md:grid-cols-[repeat(3,auto)] gap-y-16 justify-between w-full min-h-[40vh]">
        {/* the products themselves */}
        {productsArray.map((product, index) => (
          <div
            key={index}
            className="bg-[#d281ad] rounded-lg shadow-md overflow-hidden text-center justify-between w-full sm:w-[20rem] aspect-square"
          >
            {/* Product image */}
            {product.image && (
              <img
                src={product.image}
                alt={product.name ?? "Product"}
                className="w-full h-[70%] object-cover rounded-t-md"
              />
            )}

            {/* Product details */}
            <div className="mt-2 flex flex-col gap-y-1 text-[#41290c]">
              <h4 className="text-xl font-semibold capitalize ">
                {product.name ?? "Unnamed Product"}
              </h4>
              {product.price !== undefined && (
                <p className="text-lg mb-4">₦{product.price}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
