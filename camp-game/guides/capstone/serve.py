import os
from pathlib import Path
from waitress import serve
from app import app
Path('service.pid').write_text(str(os.getpid()))
serve(app, host='0.0.0.0', port=int(os.environ.get('PORT', '8000')))
