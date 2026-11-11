"""Add the website upstream while preserving the existing API and TLS config."""
from pathlib import Path
import sys

file = Path(sys.argv[1])
text = file.read_text()
if '# onefolio-web' not in text:
    if text.count('location / {') != 1 or not text.endswith('  }\n}\n'):
        raise ValueError('入口配置与预期不同，请检查后再发布')
    text = text.replace('location / {', '''location ~ ^/(?:api/)?(?:v1/|health$|live$) {
      rewrite ^/api/(.*)$ /$1 break;''', 1)
    text = text.replace('~^/v1/public/', '~^/(?:api/)?v1/public/')
    text = text[:-6] + '''    # onefolio-web
    location / {
      set $web_origin http://web:8080;
      proxy_pass $web_origin;
      proxy_http_version 1.1;
      proxy_set_header Host $host;
      proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
      proxy_set_header Connection "";
      proxy_read_timeout 30s;
    }
  }
}
'''
    # Preserve the inode of files bind-mounted into a running Nginx container.
    file.write_text(text)
