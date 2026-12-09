"""Smoke tests for the real offline compiler, including errors and execution limits."""
import json
import os
import unittest
import urllib.error
import urllib.request

BASE=os.environ.get("CPE_TEST_URL","http://127.0.0.1:8000")

def post(data, origin=BASE, content_type="application/json"):
    body=json.dumps(data).encode()
    req=urllib.request.Request(BASE+"/api/compile",data=body,
        headers={"Origin":origin,"Content-Type":content_type},method="POST")
    try:
        with urllib.request.urlopen(req,timeout=40) as response:
            return response.status,json.load(response)
    except urllib.error.HTTPError as error:
        return error.code,json.load(error)

class OfflineCompilerTests(unittest.TestCase):
    def test_metadata(self):
        with urllib.request.urlopen(BASE+"/api/compiler") as response:
            data=json.load(response)
        self.assertTrue(data["available"])
        self.assertTrue(data["offline"])
        self.assertEqual(data["compiler"],"MinGW GCC 6.3.0")

    def test_compile_run_stdin(self):
        status,data=post({"code":"#include <bits/stdc++.h>\nusing namespace std;int main(){long long x;cin>>x;cout<<x+1<<endl;}","stdin":"10000000000\n"})
        self.assertEqual(status,200)
        self.assertEqual(data["status"],"0")
        self.assertEqual(data["program_output"].strip(),"10000000001")

    def test_invalid_cpp(self):
        status,data=post({"code":"int main( {","stdin":""})
        self.assertEqual(status,200)
        self.assertTrue(data["compiler_error"])
        self.assertNotEqual(data["status"],"0")

    def test_timeout(self):
        status,data=post({"code":"int main(){volatile unsigned long long n=0;while(true)n++;}","stdin":""})
        self.assertEqual(status,200)
        self.assertIn("逾時",data["program_error"])
        self.assertNotEqual(data["status"],"0")

    def test_output_limit(self):
        status,data=post({"code":"#include <iostream>\n#include <string>\nint main(){std::cout<<std::string(2*1024*1024,'x');}","stdin":""})
        self.assertEqual(status,200)
        self.assertLessEqual(len(data["program_output"].encode()),1024*1024)
        self.assertIn("輸出超過",data["program_error"])

    def test_reject_cross_origin(self):
        status,_=post({"code":"int main(){}"},origin="https://other.example")
        self.assertEqual(status,403)

    def test_reject_form(self):
        status,_=post({"code":"int main(){}"},content_type="text/plain")
        self.assertEqual(status,415)

if __name__=="__main__":
    unittest.main(verbosity=2)

