function o(){var e=document.getElementById(location.hash.slice(1));if(e&&e.tagName==="DETAILS"){e.open=true;e.scrollIntoView()}}addEventListener("hashchange",o);o()

(function(){var r=document.getElementById('resume');r.addEventListener('change',function(){var x=r.files[0],m='';if(x&&!/\.(pdf|docx?)$/i.test(x.name))m='Attach a PDF or Word file.';else if(x&&x.size>5*1024*1024)m='The file is larger than 5 MB. Attach a smaller file.';r.setCustomValidity(m);if(m)r.reportValidity()})})();
