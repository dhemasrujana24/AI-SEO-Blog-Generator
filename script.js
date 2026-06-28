function generateSEO(){

let business =
document.getElementById("business").value;

let industry =
document.getElementById("industry").value;

let keyword =
document.getElementById("keyword").value;

let city =
document.getElementById("city").value;


document.getElementById("output").innerHTML =
"<h2>Generating SEO Strategy...</h2>";


setTimeout(() => {

let report = `

<div class="card">

<div class="card-header">
📊 Keyword Analysis
</div>

<div class="card-body">

<p><b>Primary Keyword:</b>
${keyword} in ${city}</p>

<p><b>Search Intent:</b>
Local Commercial</p>

<p><b>SEO Score:</b>
92/100</p>

</div>

</div>



<div class="card">

<div class="card-header">
📝 SEO Titles
</div>

<div class="card-body">

<ul>

<li>${keyword} in ${city}: Complete Guide</li>

<li>Why ${business} Is a Local Favorite</li>

<li>Best ${industry} in ${city}</li>

<li>Top Rated ${industry} Services</li>

<li>Your Guide to ${industry} in ${city}</li>

</ul>

</div>

</div>



<div class="card">

<div class="card-header">
🎯 Meta Description
</div>

<div class="card-body">

Looking for ${keyword} in ${city}?

Discover why ${business}
is trusted by local customers.

</div>

</div>



<div class="card">

<div class="card-header">
📈 Content Cluster Strategy
</div>

<div class="card-body">

<ul>

<li>Benefits of ${industry}</li>

<li>Industry Trends 2026</li>

<li>Customer Success Stories</li>

<li>Expert Tips</li>

<li>Buying Guide</li>

</ul>

</div>

</div>



<div class="card">

<div class="card-header">
📅 Content Calendar
</div>

<div class="card-body">

<table>

<tr>
<th>Week</th>
<th>Topic</th>
</tr>

<tr>
<td>1</td>
<td>${keyword} in ${city}</td>
</tr>

<tr>
<td>2</td>
<td>Benefits of ${industry}</td>
</tr>

<tr>
<td>3</td>
<td>Industry Trends</td>
</tr>

<tr>
<td>4</td>
<td>Customer Success Stories</td>
</tr>

</table>

</div>

</div>



<div class="card">

<div class="card-header">
📍 Local SEO Keywords
</div>

<div class="card-body">

<ul>

<li>${keyword} in ${city}</li>

<li>Best ${industry} in ${city}</li>

<li>${industry} near me</li>

<li>Affordable ${industry}</li>

<li>Top Rated ${industry}</li>

</ul>

</div>

</div>

`;

document.getElementById("output").innerHTML = report;

},1000);

}