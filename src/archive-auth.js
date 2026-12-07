/* Public viewing stays available. Guest identities own new records; only the owner can edit originals. */
firebase.initializeApp({apiKey:'AIzaSyBS0BG6UMr_sfYHr0-CjCcKxMKwcOcCJKw',authDomain:'mismith.firebaseapp.com',databaseURL:'https://mismith.firebaseio.com',projectId:'firebase-mismith'});
window.archiveAuth = {
  ready: new Promise(function(resolve,reject){
    var stop = firebase.auth().onAuthStateChanged(function(user){
      stop();
      if (user) resolve(user); else firebase.auth().signInAnonymously().then(function(result){ resolve(result.user); }, reject);
    }, reject);
  }),
  isOwner: function(user){ return !!user && ((user.email === 'murray@mismith.info' && user.emailVerified) || user.uid === 'facebook:120605287'); },
  error: function(error){ console.error(error); alert('Could not save. Sign in as the owner to edit a preserved project, or create a new one.'); }
};
archiveAuth.ready.catch(function(error){console.error('Guest sign-in failed',error.code);});
var ownerButton = document.createElement('button');
ownerButton.type='button'; ownerButton.textContent='Owner sign-in';
ownerButton.style.cssText='position:fixed;right:12px;bottom:12px;z-index:10000;font:12px sans-serif;padding:6px 10px;';
ownerButton.onclick=function(){firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()).then(function(){location.reload();}).catch(archiveAuth.error);};
document.body.appendChild(ownerButton);
firebase.auth().onAuthStateChanged(function(user){if(archiveAuth.isOwner(user)){ownerButton.textContent='Owner signed in';ownerButton.disabled=true;}});
