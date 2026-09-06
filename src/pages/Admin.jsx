wjimport React, { useEffect } from "react";
import Navbar from "../Components/Navbar";
import { getRejectPendingPosts } from "../api";
import { Button, Modal } from "flowbite-react";
import { aproveRejectPost } from "../api";
import { useParams } from "react-router";
import { getProductsBrief } from "../api";

export function AdminDashboard() {
  const [pendingPosts, setPendingPosts] = React.useState([]);
  const [mappedPP, setMappedPP] = React.useState([]);
  const [rejectedPost, setrejectedPost] = React.useState([]);
  const [mappedRP, setmappedRP] = React.useState([]);
  const [apprPost, setApprPost] = React.useState([]);
  const [mappedAP, setmappedAP] = React.useState([]);
  const [dropPost, setDropPost] = React.useState([]);
  const [mappedDP, setmappedDP] = React.useState([]);

  const mapPendingPost = () => {
    if (pendingPosts) {
      const res = pendingPosts?.map((data, i) => {
        return (
          <div
            onClick={() =>
              (window.location =
                "/administration/review/" +
                data.seller.seller_id +
                "/" +
                data.product_id)
            }
            key={i}
            className="flex flex-col bg-slate-100 p-4 rounded-lg"
          >
            <img className="w-40" src={data?.images[0].link} alt="images" />
            <h3 className="text-lg font-semibold">{data?.product_name}</h3>
            <h3 className="text-md font-semibold">{data?.seller.name}</h3>
            <h4>Rp.{data?.price}</h4>
          </div>
        );
      });
      setMappedPP(mappedPP?.concat(res));
    }
  };

  const mapRejectedPost = () => {
    if (rejectedPost) {
      const res = rejectedPost?.map((data, i) => {
        return (
          <div
            onClick={() =>
              (window.location =
                "/administration/review/" +
                data.seller.seller_id +
                "/" +
                data.product_id)
            }
            key={i}
            className="flex flex-col bg-slate-100 p-4 rounded-lg"
          >
            <img className="w-40" src={data?.images[0].link} alt="images" />
            <h3 className="text-lg font-semibold">{data?.product_name}</h3>
            <h3 className="text-md font-semibold">{data?.seller.name}</h3>
            <h4>Rp.{data?.price}</h4>
          </div>
        );
      });
      setmappedRP(mappedRP?.concat(res));
    }
  };

  const mapAppPost = () => {
    if (apprPost) {
      const res = apprPost?.map((data, i) => {
        return (
          <div
            onClick={() =>
              (window.location =
                "/administration/review/" +
                data.seller.seller_id +
                "/" +
                data.product_id)
            }
            key={i}
            className="flex flex-col bg-slate-100 p-4 rounded-lg"
          >
            <img className="w-40" src={data?.images[0].link} alt="images" />
            <h3 className="text-lg font-semibold">{data?.product_name}</h3>
            <h3 className="text-md font-semibold">{data?.seller.name}</h3>
            <h4>Rp.{data?.price}</h4>
          </div>
        );
      });
      setmappedAP(mappedAP?.concat(res));
    }
  };

  const mapDropPost = () => {
    if (dropPost) {
      const res = dropPost?.map((data, i) => {
        return (
          <div
            onClick={() =>
              (window.location =
                "/administration/review/" +
                data.seller.seller_id +
                "/" +
                data.product_id)
            }
            key={i}
            className="flex flex-col bg-slate-100 p-4 rounded-lg"
          >
            <img className="w-40" src={data?.images[0].link} alt="images" />
            <h3 className="text-lg font-semibold">{data?.product_name}</h3>
            <h3 className="text-md font-semibold">{data?.seller.name}</h3>
            <h4>Rp.{data?.price}</h4>
          </div>
        );
      });
      setmappedDP(mappedDP?.concat(res));
    }
  };

  const fetchPP = async () => {
    let res = await getRejectPendingPosts("pendings");
    setPendingPosts(pendingPosts.concat(res));
  };
  const fetchRP = async () => {
    let res = await getRejectPendingPosts("rejected");
    setrejectedPost(rejectedPost.concat(res));
  };
  const fetchAP = async () => {
    let res = await getRejectPendingPosts("approved");
    setApprPost(apprPost.concat(res));
  };
  const fetchDP = async () => {
    let res = await getRejectPendingPosts("dropped");
    setDropPost(dropPost.concat(res));
  };

  useEffect(() => {
    fetchPP();
    fetchRP();
    fetchAP();
    fetchDP();
  }, []);
  useEffect(() => {
    mapPendingPost();
  }, [pendingPosts]);
  useEffect(() => {
    mapRejectedPost();
  }, [rejectedPost]);
  useEffect(() => {
    mapAppPost();
  }, [apprPost]);
  useEffect(() => {
    mapDropPost();
  }, [dropPost]);

  return (
    <>
      <Navbar />
      <div className="mt-32 w-screen flex justify-center items-center flex-col p-[10px]">
        <div className="flex flex-col items-center gap-[10px]">
          <h1 className="text-3xl font-semibold uppercase">Admin Page</h1>
          <a
            href="/logout"
            className="inline-block flex-1 md:w-40 rounded-lg bg-red-500 px-8 py-3 text-center text-sm font-semibold text-white outline-none ring-indigo-300 transition duration-100 hover:bg-indigo-600 focus-visible:ring active:bg-indigo-700 sm:flex-none md:text-base"
          >
            Logout
          </a>
        </div>
        <div className="mt-10">
          <h2 className="text-xl">Pending Posts</h2>
          <div className="flex flex-wrap gap-4">{mappedPP}</div>
        </div>
        <div className="mt-10">
          <h2 className="text-xl">Rejected Posts</h2>
          <div className="flex flex-wrap gap-4">{mappedRP}</div>
        </div>
        <div className="mt-10">
          <h2 className="text-xl">Aproved Posts</h2>
          <div className="flex flex-wrap gap-4">{mappedAP}</div>
        </div>
        <div className="mt-10">
          <h2 className="text-xl">Dropped Posts</h2>
          <div className="flex flex-wrap gap-4">{mappedDP}</div>
        </div>
      </div>
    </>
  );
}

export function ReviewProduct() {
  const id = useParams().id;
  const sellerid = useParams().seller;
  const [data, setData] = React.useState([]);
  const [statusMsg, setStatusMsg] = React.useState("");

  const fetchProduct = async () => {
    const datas = await getProductsBrief(sellerid, id);
    setData(datas);
    console.log(datas);
  };

  const handleACC = async (acc) => {
    await aproveRejectPost(data.product_id, acc, data.status === "pending" ? "pendings" : data.status, statusMsg);
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div>
      <div>
        <div>
          Images:
          {data?.images?.map((img, i) => {
            return (
              <img
                className="w-40"
                key={i}
                src={img.link}
                alt={"product Img " + i}
              />
            );
          })}
        </div>
        <h3 className="text-lg font-semibold">Name: {data?.product_name}</h3>
        <h3 className="text-md font-semibold">Seller: {data?.seller?.name}</h3>
        <h4>Price: Rp.{data?.price}</h4>
        <p>Product Id: {data?.product_id}</p>
        <p>date: {data?.release_date}</p>
        <p>status: {data?.status}</p>
        <p>like: {data?.like}</p>
        <p>interaction: {data?.interaction}</p>
        <p>view: {data?.view}</p>
        <p>desc: {data?.description}</p>
        <p>category: {data?.category}</p>
      </div>

      <div className="flex flex-col gap-4 items-start">
        <input
          onChange={(e) => setStatusMsg(e.target.value)}
          placeholder="Message"
          type="text"
        />
        <div className="flex gap-3">
          {data.status === "pending" && (
            <>
              <Button onClick={() => handleACC("approve")}>Approve</Button>
              <Button color="red" onClick={() => handleACC("reject")}>
                Reject
              </Button>
            </>
          )}
          {data.status === "rejected" && (
            <>
              <Button onClick={() => handleACC("approve")}>Approve</Button>
            </>
          )}
          {data.status === "approved" && (
            <>
              <Button color="red" onClick={() => handleACC("drop")}>
                Drop
              </Button>
            </>
          )}
          {data.status === "dropped" && (
            <>
              <Button onClick={() => handleACC("approve")}>Re-approve</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
