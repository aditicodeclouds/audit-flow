<!DOCTYPE html>
<html>
<head>
    <title>AuditFlow</title>

    <link rel="stylesheet" href="assets/style.css">

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
</head>
<body>

<div class="container">

    <h1>AuditFlow - Website Audit Tool</h1>
    <div class="input-wrap">
        <div class="input-group">
                <input type="text"
                    id="url"
                    placeholder="https://example.com">
            <span id="msg"></span>
        </div>
        <button id="scanBtn">Scan Website</button>
    </div>

    <div id="results"></div>

</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>

<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="assets/app.js"></script>

</body>
</html>
