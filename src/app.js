'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const type = 'getStatus';
  const btnComboId = document.getElementById('btnComboId');
  const txtComboName = document.getElementById('txtComboName');
  const txtComboId = document.getElementById('txtComboId');
  const btnCookie = document.getElementById('btnCookie');
  const tbCookie = document.getElementById('tbCookie');


  async function getCookie(){
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if (!tab || !tab.url) {
      alert('无法获取当前标签页');
      return;
    }

    const cookies = await chrome.cookies.getAll({url: tab.url});
    // const allCookies = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join(';')
    const cookie = cookies.find(cookie => cookie.name == 'xq_a_token')
    const allCookies = `${cookie.name}=${cookie.value};`
    tbCookie.textContent = allCookies;
  }


  async function getComboId(){
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if (!tab || !tab.url) {
      alert('无法获取当前标签页');
      return;
    }

    const result = await chrome.scripting.executeScript({
      target: {tabId: tab.id},
      func: () => {
        let symbol = document.querySelector('.cube-title > .symbol')?.textContent;
        let name = document.querySelector('.cube-title > .name')?.textContent;
        return {user_id: symbol, name: name};
      }
    });
    txtComboId.value = result[0].result.user_id;
    txtComboName.value = result[0].result.name;
  }


  btnCookie.onclick = async () => {
      await getCookie();
  };

  btnComboId.onclick = async () => {
    await getComboId();
  };
});

// chrome.tabs.query({active:true, currentWindow:true}, function(tabs){
//   chrome.tabs.sendMessage(tabs[0].id, {type, status})
// });