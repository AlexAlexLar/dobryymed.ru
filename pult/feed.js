const PUBLIC_SHEET='1pqvHF81qcw5HzJMYyjmCdRVf5O7JdRWuFIGtfWnXSfY';
const FEED='https://docs.google.com/spreadsheets/d/'+PUBLIC_SHEET+'/gviz/tq?gid=0&headers=1&range=A1%3AL1000';

window.readPublicFeed=data=>parent.postMessage(data,'*');
const tag=document.createElement('script');
tag.src=FEED+'&tqx=out:json;responseHandler:readPublicFeed';
tag.onerror=()=>parent.postMessage(null,'*');document.head.append(tag);
