$("#url").click(function () {
    $('#msg').html("");
    $('#msg').removeClass('error');
});

$("#scanBtn").click(function () {
    $('#msg').html("");
    $('#msg').removeClass('error');
    $("#results").html('');

    let url = $("#url").val();

    if (url == '') {
        $('#msg').html("Please enter website URL");
        $('#msg').addClass('error');
        return;
    }

    // Disable button + input
    $("#scanBtn").prop("disabled", true);
    $("#url").prop("disabled", true);

    // Loader
    $("#scanBtn").html(`
        <div class="loader-wrap">
            <div class="loader"></div>
            <span>Scanning...</span>
        </div>
    `);

    $.ajax({

        url: 'scan.php',

        type: 'POST',

        dataType: 'json',

        data: {
            url: url
        },

        success: function (res) {

            renderResults(res);

        },

        error: function () {

            $("#results").html(`
                <p style="color:red;">
                    Something went wrong while scanning.
                </p>
            `);

        },

        complete: function () {

            // Enable again
            $("#scanBtn").prop("disabled", false);
            $("#url").prop("disabled", false);
            $("#scanBtn").html('Scan Website');

        }

    });

});

function renderResults(res)
{
    let html = '';

    html += `
    <div class="card">

        <h2>✅ SEO Audit</h2>

        <p><strong>Title:</strong>
        ${res.seo.title || 'N/A'}</p>

        <p><strong>Description:</strong>
        ${res.seo.meta_description || 'N/A'}</p>

        <p><strong>Canonical:</strong>
        ${res.seo.canonical || 'N/A'}</p>

        <p><strong>Robots.txt:</strong>
        ${res.seo.robots_txt ? 'YES' : 'NO'}</p>

        <p><strong>Sitemap.xml:</strong>
        ${res.seo.sitemap_xml ? 'YES' : 'NO'}</p>

        <p><strong>H1 Count:</strong>
        ${res.seo.h1_count}</p>

        <p><strong>Missing ALT Tags:</strong>
        ${res.seo.missing_alt_tags}</p>

    </div>
    `;

    html += `
        <div class="card">

            <h2>✅ Tracking Check</h2>

            <p>
                <strong>GTM:</strong>
                ${res.tracking.gtm.installed ? 'YES' : 'NO'}

                ${
                    res.tracking.gtm.installed &&
                    res.tracking.gtm.id
                        ? `(${res.tracking.gtm.id})`
                        : ''
                }
            </p>

            <p>
                <strong>GA4:</strong>
                ${res.tracking.ga4.installed ? 'YES' : 'NO'}

                ${
                    res.tracking.ga4.installed &&
                    res.tracking.ga4.id
                        ? `(${res.tracking.ga4.id})`
                        : ''
                }
            </p>

            <p>
                <strong>Facebook Pixel:</strong>
                ${res.tracking.facebook_pixel.installed ? 'YES' : 'NO'}

                ${
                    res.tracking.facebook_pixel.installed &&
                    res.tracking.facebook_pixel.id
                        ? `(${res.tracking.facebook_pixel.id})`
                        : ''
                }
            </p>

            <p>
                <strong>Hotjar:</strong>
                ${res.tracking.hotjar.installed ? 'YES' : 'NO'}

                ${
                    res.tracking.hotjar.installed &&
                    res.tracking.hotjar.id
                        ? `(${res.tracking.hotjar.id})`
                        : ''
                }
            </p>

            <p>
                <strong>Clarity:</strong>
                ${res.tracking.clarity.installed ? 'YES' : 'NO'}

                ${
                    res.tracking.clarity.installed &&
                    res.tracking.clarity.id
                        ? `(${res.tracking.clarity.id})`
                        : ''
                }
            </p>

        </div>
        `;

    html += `
    <div class="card">

        <h2>✅ Broken Links</h2>
    `;

    if (res.broken_links.length > 0) {

        res.broken_links.forEach(link => {

            html += `
            <p style="color:red;">

                ${link.status}
                -
                ${link.url}

            </p>
            `;
        });

    } else {

        html += `<p>No broken links found</p>`;
    }

    html += `</div>`;

    html += `
    <div class="card">

        <h2>✅ Form Tester</h2>
    `;

    if (res.forms.length > 0) {

        res.forms.forEach(form => {

            // Skip empty forms
            if (
                (!form.action || form.action.trim() === '') &&
                (!form.method || form.method.trim() === '')
            ) {
                return;
            }

            html += `

            <div style="
                border:1px solid #ddd;
                padding:10px;
                margin-bottom:10px;
            ">

                <p><strong>Action:</strong>
                ${form.action || 'N/A'}</p>

                <p><strong>Method:</strong>
                ${form.method || '-'}</p>

            </div>
            `;
        });

    } else {

        html += `<p>No forms detected</p>`;
    }

    html += `</div>`;

    html += `
    <div class="card">

        <h2>✅ WooCommerce Checks</h2>

        <p>WooCommerce Detected:
        ${res.woocommerce.woocommerce ? 'YES' : 'NO'}</p>

        <p>Cart Page:
        ${res.woocommerce.cart ? 'YES' : 'NO'}</p>

        <p>Checkout Page:
        ${res.woocommerce.checkout ? 'YES' : 'NO'}</p>

    </div>
    `;

    html += `
    <div class="card">

        <h2>✅ Performance Snapshot</h2>

        <p>Page Size:
        ${res.performance.page_size_kb} KB</p>

        <p>Image Count:
        ${res.performance.image_count || 0}</p>

        <p>Script Count:
        ${res.performance.script_count || 0}</p>

        <p>CSS Count:
        ${res.performance.css_count || 0}</p>

    </div>
    `;

    html += `
    <div class="card">

        <h2>✅ Console Error Detector</h2>

        <p>
            Browser console detection requires
            Chrome Headless or Playwright integration.
        </p>

    </div>
    `;

    $("#results").html(html);

    // PDF Button
    $("#results").prepend(`
        <button id="downloadPdf" class="pdf-btn" title="Download Full Report PDF">
            <span class="pdf-icon">⬇</span> PDF
        </button>
    `);
}

$(document).on("click", "#downloadPdf", function () {

    $("#downloadPdf").hide();

    html2canvas(document.querySelector("#results"), {
        scale: 2
    }).then(canvas => {

        const imgData = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF('p', 'mm', 'a4');

        const pdfWidth = 210;
        const pdfHeight = 297;

        const margin = 10;

        const imgWidth = pdfWidth - (margin * 2);

        const imgHeight =
            (canvas.height * imgWidth) / canvas.width;

        let heightLeft = imgHeight;

        let position = margin;

        // First Page
        pdf.addImage(
            imgData,
            'PNG',
            margin,
            position,
            imgWidth,
            imgHeight
        );

        heightLeft -= (pdfHeight - margin * 2);

        // Additional Pages
        while (heightLeft > 0) {

            position =
                heightLeft - imgHeight + margin;

            pdf.addPage();

            pdf.addImage(
                imgData,
                'PNG',
                margin,
                position,
                imgWidth,
                imgHeight
            );

            heightLeft -= (pdfHeight - margin * 2);
        }

        pdf.save("website-audit-report.pdf");

        $("#downloadPdf").show();

    });

});