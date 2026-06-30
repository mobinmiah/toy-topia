import React, { Suspense } from "react";
import { useLoaderData } from "react-router";
import PopulerToys from "../../components/PopulerToys/PopulerToys";
import Loading from "../../components/Loading/Loading";
import NewArival from "../NewArival/NewArival";
import WhyChooseUs from "../WhyChoseUs/WhyChoseUs";

const Home = () => {
  const data = useLoaderData();
  const populerData = data.slice(0, 12);
  const araivalData = data.slice(10, 15);

  return (
    <div>
      <title>ToyTopia | Home</title>
      <div className="lg:grid grid-cols-12 gap-5 mt-5">
        <section className="md:col-span-9">
          <Suspense fallback={<Loading></Loading>}>
            <PopulerToys
              key={populerData.toyId}
              populerData={populerData}
            ></PopulerToys>
          </Suspense>
        </section>
        <section className="col-span-3 ">
          <Suspense fallback={<Loading></Loading>}>
            <NewArival
              key={araivalData.toyId}
              araivalData={araivalData}
            ></NewArival>
          </Suspense>
        </section>
      </div>
    
      <section>
        <WhyChooseUs></WhyChooseUs>
      </section>
    </div>
  );
};

export default Home;
