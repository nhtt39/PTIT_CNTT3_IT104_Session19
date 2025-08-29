import React, { useRef } from "react";

export default function Ex7() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <div>
        <h1> Cuộn tới nội dung</h1>
        <button onClick={handleScroll} > Đi tới phần nội dung </button>
      </div>
      <div>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel impedit dolorum ex quia totam, nobis quisquam odio, ipsam quam iste tempora illum possimus odit beatae at culpa officia? Ad, fuga.
        </p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius minus totam sed nesciunt veritatis, cupiditate repellendus consequuntur voluptatem aspernatur doloremque quae illum voluptate dolor quas explicabo nemo velit fugit? Itaque!</p>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae obcaecati sunt voluptas, quia aperiam vero repudiandae cumque facilis. Quia eligendi sunt sed sapiente debitis et, illum ipsum asperiores deserunt ipsa.</p>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Esse culpa, eius iste animi explicabo corrupti obcaecati modi dolor commodi labore, dolore at aliquam hic reiciendis nam vitae laudantium dolores. Cumque?</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem adipisci quis suscipit sunt omnis quo. Esse, optio. Vel cupiditate fuga hic reiciendis quae error. Placeat nisi aliquid nobis obcaecati nam!</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit magnam doloremque ab nobis, odio voluptatem expedita obcaecati, aliquid, ea vitae inventore veniam enim aspernatur. Quia voluptas omnis amet necessitatibus blanditiis.</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus unde recusandae, quis saepe, ea animi odit sapiente, suscipit molestias cupiditate libero? Reiciendis fugiat doloremque commodi maxime, harum ex obcaecati. Repellendus!</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas et repellendus sequi id commodi alias inventore nesciunt adipisci voluptatum. Doloribus modi in maiores vitae sunt nam maxime deserunt quisquam eum!</p>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis quos totam saepe unde, nulla id animi dolorum culpa, tenetur facere aspernatur tempore obcaecati eveniet? Quia sequi porro repellat atque necessitatibus!</p>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Similique tempore, voluptates cumque aut quo numquam ad corporis cupiditate aspernatur ex libero. Maiores eveniet, molestias in facilis deleniti commodi numquam et.</p>
      </div>
    </div>
  );
}