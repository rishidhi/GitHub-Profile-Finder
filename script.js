let searchBtn = document.querySelector(".search");
    let usernameinp = document.querySelector(".usernameinp");
 let card= document.querySelector(".card");

function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`)
    .then((raw) =>{
        if (!raw.ok) throw new Error("user not found.");
        return raw.json();
    });
}

function getRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
    .then((raw)=>{
if(!raw.ok) throw new Error("failed to fetch repos...")
        return raw.json()
    })
    
}

    getProfileData("rishidhi").then(function(data){
        console.log(data);
        
    });
    getRepos("rishidhi").then(function(data){
        console.log(data);
    });

    function decorateProfileData(details){

       let data =   `<img 
        src="${details.avatar_url}" 
        
        class="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-blue-500"
      />

      <h2 class="text-xl font-semibold">${details.login}</h2>
      <p class="text-gray-400 text-sm mt-1">
       ${details.bio ? details.bio : "no bio available"}
      </p>

   
      <div class="flex justify-between mt-6 text-sm">
        <div>
          <p class="text-lg font-bold">${details.public_repos}</p>
          <p class="text-gray-400">Repos</p>
        </div>
        <div>
          <p class="text-lg font-bold">${details.followers}</p>
          <p class="text-gray-400">Followers</p>
        </div>
        <div>
          <p class="text-lg font-bold">${details.following}</p>
          <p class="text-gray-400">Following</p>
        </div>
      </div>
       <a href="https://github.com/${details.login}" target="_blank" 
         class=" inline-block mt-6 text-blue-400 hover:underline">
        View Profile →
      </a>
`;

      card.innerHTML = data;
    }

    
    searchBtn.addEventListener("click",function(){
 
   let  username = usernameinp.value.trim();
   if(username.length>0) {
    getProfileData(username).then(function(data){
       decorateProfileData(data);
    })
   } else{
    alert();
   }
    })

 