const reels = [
  {
    username: "Pinky_Sharma",
    likecount: 1240,
    isliked: false,
    commentcount: 85,
    isfollowed: true,
    sharecount: 34,
    userprofile: "https://images.unsplash.com/photo-1586078130702-d208859b6223?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vZGVsc3xlbnwwfHwwfHx8MA%3D%3D",
    captions: "Chasing sunsets 🌅",
    video: "reels/16987645-uhd_2160_3840_24fps.mp4"
  },
  {
    username: "travel_with_riya",
    likecount: 5320,
    isliked: true,
    commentcount: 210,
    isfollowed: false,
    sharecount: 98,
    userprofile: "https://randomuser.me/api/portraits/women/21.jpg",
    captions: "Mountains are calling 🏔️",
    video: "reels/12117972-hd_1080_1920_60fps.mp4"
  },
  {
    username: "fit_ankit",
    likecount: 2890,
    isliked: false,
    commentcount: 140,
    isfollowed: true,
    sharecount: 67,
    userprofile: "https://randomuser.me/api/portraits/men/32.jpg",
    captions: "No pain no gain 💪",
    video: "reels/10366920-hd_1080_1920_24fps.mp4"
  },
  {
    username: "Photohsoot",
    likecount: 8740,
    isliked: true,
    commentcount: 430,
    isfollowed: true,
    sharecount: 120,
    userprofile: "https://randomuser.me/api/portraits/women/45.jpg",
    captions: "Clicking pictures",
    video: "reels/8126493-hd_1080_1920_25fps.mp4"
  },
  {
    username: "tech_guru",
    likecount: 1560,
    isliked: false,
    commentcount: 60,
    isfollowed: false,
    sharecount: 25,
    userprofile: "https://randomuser.me/api/portraits/men/55.jpg",
    captions: "Coding all night 💻",
    video: "reels/8126493-hd_1080_1920_25fps.mp4"
  },
  {
    username: "dance_with_me",
    likecount: 9650,
    isliked: true,
    commentcount: 520,
    isfollowed: true,
    sharecount: 200,
    userprofile: "https://randomuser.me/api/portraits/women/65.jpg",
    captions: "Feel the beat 🎶",
    video: "reels/8929511-hd_1080_1920_30fps.mp4"
  },
  {
    username: "nature_clicks",
    likecount: 3420,
    isliked: false,
    commentcount: 175,
    isfollowed: false,
    sharecount: 54,
    userprofile: "reels/video4.mp4",
    captions: "Peace in nature 🌿",
    video: "reels/15678857_1080_1920_30fps.mp4"
  },
  {
    username: "Dadda_Williams",
    likecount: 11200,
    isliked: true,
    commentcount: 890,
    isfollowed: true,
    sharecount: 310,
    userprofile: "https://images.unsplash.com/photo-1597339749183-6f59e70e685c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
    captions: "Relatable AF 😂",
    video: "reels/7812405-hd_1080_1920_25fps.mp4"
  },
  {
    username: "fashion_diva",
    likecount: 6780,
    isliked: false,
    commentcount: 260,
    isfollowed: false,
    sharecount: 90,
    userprofile: "https://randomuser.me/api/portraits/women/90.jpg",
    captions: "OOTD 💃",
    video: "reels/8126496-hd_1080_1920_25fps.mp4"
  },
  {
    username: "gaming_zone",
    likecount: 4200,
    isliked: true,
    commentcount: 310,
    isfollowed: true,
    sharecount: 150,
    userprofile: "https://randomuser.me/api/portraits/men/95.jpg",
    captions: "Clutch moment 🎮🔥",
    video: "reels/6090853-uhd_2160_3840_25fps.mp4"
  }
];

var sum = ""

reels.forEach(function(elem){
    sum = sum + `                <div class="reels">
                    <video autoplay loop muted src="${elem.video}"></video>
                    <div class="bottom">
                        <div class="user">
                                <img src="${elem.userprofile}" alt="">
                        <h6>${elem.username}</h6>
                        <button>${elem.isfollowed?"Unfollowed":"Follow"}</button>
                        </div>
                        <h3>${elem.captions}</h3>
                    </div>
                    <div class="right">
                        <div class="like">
                            <h4 class="like-icon">${elem.isliked?'<i class="love ri-heart-fill"></i>':'<i class="ri-heart-line"></i>'}</h4>
                            <h6>${elem.likecount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentcount}</h6>
                        </div>
                          <div class="share">
                            <h4 class="share-icon"><i class="ri-send-ins-line"></i></h4>
                            <h6>${elem.sharecount}</h6>
                        </div>
                            <div class="menu">
                            <h4 class="menu-icon"><i class="ri-more-2-line"></i></h4>
                        </div>
                    </div>
                </div>`
})

var allreels = document.querySelector(".all-reels")

allreels.innerHTML = sum